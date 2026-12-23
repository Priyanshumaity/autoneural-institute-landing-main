import hmac
import pyotp
from django.conf import settings
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.hashers import check_password, make_password
from django.db import transaction
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import AdminControlState
from common.audit import log_audit_event
from common.authentication import issue_signed_token
from common.permissions import IsAdminRole
from common.throttling import (
    AdminActionThrottle,
    PublicReadThrottle,
    check_rate_limit_with_retry,
    get_client_ip,
    rate_limited_response,
    reset_rate_limit,
)

User = get_user_model()


def _get_admin_auth_status_payload() -> dict:
    state, _ = AdminControlState.objects.get_or_create(singleton_key='master')
    has_env = bool(settings.ADMIN_PASSCODE)
    has_claimed = bool(state.passcode_hash)
    return {
        'configured': has_env or has_claimed,
        'needsBootstrap': not has_env and not has_claimed,
        'source': 'env' if has_env else ('claimed' if has_claimed else 'unconfigured'),
        'mfaEnabled': bool(state.mfa_enabled),
        'mfaRequired': bool(settings.ADMIN_MFA_REQUIRED or state.mfa_enabled),
    }


def _verify_admin_passcode(raw_passcode: str) -> bool:
    if not raw_passcode:
        return False
    if settings.ADMIN_PASSCODE:
        return hmac.compare_digest(raw_passcode, settings.ADMIN_PASSCODE)
    state = AdminControlState.objects.filter(singleton_key='master').first()
    if not state or not state.passcode_hash:
        return False
    return check_password(raw_passcode, state.passcode_hash)


def _ensure_admin_user() -> User:
    email = settings.ADMIN_EMAIL
    user, created = User.objects.get_or_create(
        email=email,
        defaults={'role': User.ROLE_ADMIN, 'full_name': 'Master Admin', 'is_staff': True},
    )
    if created or user.role != User.ROLE_ADMIN:
        user.role = User.ROLE_ADMIN
        user.is_staff = True
        user.save(update_fields=['role', 'is_staff'])
    return user


@method_decorator(csrf_exempt, name='dispatch')
class AdminAuthStatusView(APIView):
    throttle_classes = [PublicReadThrottle]

    def get(self, request):
        return Response(_get_admin_auth_status_payload())


@method_decorator(csrf_exempt, name='dispatch')
class AdminBootstrapView(APIView):
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        passcode = (request.data.get('passcode') or '').strip()
        if len(passcode) < 6 or len(passcode) > 72:
            return Response(
                {'error': 'Passcode must be between 6 and 72 characters.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        with transaction.atomic():
            if settings.ADMIN_PASSCODE:
                return Response(
                    {'error': 'Admin passcode is already configured.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            state, _ = AdminControlState.objects.select_for_update().get_or_create(singleton_key='master')
            if state.passcode_hash:
                return Response(
                    {'error': 'Admin passcode is already configured.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            state.passcode_hash = make_password(passcode)
            state.save(update_fields=['passcode_hash', 'updated_at'])
            admin_user = _ensure_admin_user()

        token = issue_signed_token(role='ADMIN', user_id=admin_user.id, email=admin_user.email)
        log_audit_event(
            action='ADMIN_BOOTSTRAP_CLAIMED',
            actor_email=admin_user.email,
            actor_role='ADMIN',
            target_type='AdminControlState',
            target_id='master',
            request=request,
        )
        return Response({'ok': True, 'adminToken': token})


@method_decorator(csrf_exempt, name='dispatch')
class AdminLoginView(APIView):
    def post(self, request):
        ip = get_client_ip(request)
        allowed, _, retry_after = check_rate_limit_with_retry('admin_login', ip, limit=10, window_seconds=300)
        if not allowed:
            return rate_limited_response(
                'Too many failed login attempts. Please try again in a few minutes.',
                retry_after,
            )

        status_info = _get_admin_auth_status_payload()
        if not status_info['configured']:
            return Response(
                {'error': 'Admin passcode has not been configured yet.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        passcode = (request.data.get('passcode') or '').strip()
        otp = (request.data.get('otp') or '').strip()

        if not passcode or not _verify_admin_passcode(passcode):
            log_audit_event(
                action='ADMIN_LOGIN_FAILED',
                actor_email=settings.ADMIN_EMAIL,
                actor_role='ANONYMOUS',
                details={'reason': 'Invalid passcode'},
                request=request,
            )
            return Response({'error': 'Invalid admin passcode.'}, status=status.HTTP_401_UNAUTHORIZED)

        state = AdminControlState.objects.filter(singleton_key='master').first()
        if state and state.mfa_enabled and state.mfa_secret:
            if not otp:
                return Response(
                    {'error': 'Enter the 6-digit authenticator MFA code.', 'mfaRequired': True},
                    status=status.HTTP_401_UNAUTHORIZED,
                )
            totp = pyotp.TOTP(state.mfa_secret)
            if not totp.verify(otp, valid_window=1):
                return Response(
                    {'error': 'Invalid MFA verification code.', 'mfaRequired': True},
                    status=status.HTTP_401_UNAUTHORIZED,
                )

        reset_rate_limit('admin_login', ip)
        admin_user = _ensure_admin_user()
        token = issue_signed_token(role='ADMIN', user_id=admin_user.id, email=admin_user.email)
        log_audit_event(
            action='ADMIN_LOGIN_SUCCESS',
            actor_email=admin_user.email,
            actor_role='ADMIN',
            request=request,
        )
        return Response({'ok': True, 'adminToken': token, 'mfaEnabled': bool(state and state.mfa_enabled)})


@method_decorator(csrf_exempt, name='dispatch')
class AdminMfaSetupView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        state, _ = AdminControlState.objects.get_or_create(singleton_key='master')
        if not state.mfa_secret:
            state.mfa_secret = pyotp.random_base32()
            state.save(update_fields=['mfa_secret'])
        totp = pyotp.TOTP(state.mfa_secret)
        uri = totp.provisioning_uri(name=settings.ADMIN_EMAIL, issuer_name='AutoNeural Institute')
        return Response({
            'mfaEnabled': state.mfa_enabled,
            'secret': state.mfa_secret,
            'otpauthUri': uri,
        })


@method_decorator(csrf_exempt, name='dispatch')
class AdminMfaToggleView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        state, _ = AdminControlState.objects.get_or_create(singleton_key='master')
        action = (request.data.get('action') or 'enable').strip().lower()
        code = (request.data.get('otp') or '').strip()

        if action == 'disable':
            state.mfa_enabled = False
            state.save(update_fields=['mfa_enabled'])
            log_audit_event(
                action='ADMIN_MFA_DISABLED',
                actor_email=getattr(request.user, 'email', settings.ADMIN_EMAIL),
                actor_role='ADMIN',
                request=request,
            )
            return Response({'ok': True, 'mfaEnabled': False})

        if not state.mfa_secret:
            return Response({'error': 'Initialize MFA setup first.'}, status=status.HTTP_400_BAD_REQUEST)
        if not pyotp.TOTP(state.mfa_secret).verify(code, valid_window=1):
            return Response({'error': 'Invalid 6-digit authenticator code.'}, status=status.HTTP_400_BAD_REQUEST)

        state.mfa_enabled = True
        state.save(update_fields=['mfa_enabled'])
        log_audit_event(
            action='ADMIN_MFA_ENABLED',
            actor_email=getattr(request.user, 'email', settings.ADMIN_EMAIL),
            actor_role='ADMIN',
            request=request,
        )
        return Response({'ok': True, 'mfaEnabled': True})


@method_decorator(csrf_exempt, name='dispatch')
class UnifiedAuthLoginView(APIView):
    """Unified RBAC login endpoint for Faculty, Students, and Administrators."""

    def post(self, request):
        ip = get_client_ip(request)
        email = (request.data.get('email') or '').strip().lower()
        password = (request.data.get('password') or '').strip()
        allowed, _, retry_after = check_rate_limit_with_retry('unified_login', f'{ip}:{email}', limit=10, window_seconds=300)
        if not allowed:
            return rate_limited_response(
                'Too many login attempts. Please wait a few minutes.',
                retry_after,
            )

        if not email or not password:
            return Response({'error': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(request, username=email, password=password)
        if not user or not user.is_active:
            return Response({'error': 'Invalid email or password.'}, status=status.HTTP_401_UNAUTHORIZED)

        reset_rate_limit('unified_login', f'{ip}:{email}')
        reg_id = None
        if user.role == User.ROLE_STUDENT:
            reg = user.registrations.filter(payment_status='confirmed').first()
            reg_id = reg.id if reg else None

        token = issue_signed_token(
            role=user.role,
            user_id=user.id,
            registration_id=reg_id,
            email=user.email,
        )
        log_audit_event(
            action='USER_LOGIN',
            actor_email=user.email,
            actor_role=user.role,
            request=request,
        )
        return Response({
            'ok': True,
            'token': token,
            'user': {
                'id': user.id,
                'email': user.email,
                'fullName': user.full_name,
                'role': user.role,
                'registrationId': reg_id,
            },
        })


class AuthMeView(APIView):
    throttle_classes = [PublicReadThrottle]

    def get(self, request):
        user = request.user
        if not user or not getattr(user, 'is_authenticated', False):
            return Response({'authenticated': False}, status=status.HTTP_401_UNAUTHORIZED)
        return Response({
            'authenticated': True,
            'role': getattr(user, 'role', 'STUDENT'),
            'email': getattr(user, 'email', ''),
            'registrationId': getattr(user, 'registration_id', None),
        })

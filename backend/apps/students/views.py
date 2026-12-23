from django.contrib.auth.hashers import check_password
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.admissions.models import AdmissionRegistration
from apps.assessments.models import Assignment, AssignmentSubmission
from apps.attendance.models import AttendanceRecord
from apps.certificates.models import Certificate
from apps.courses.models import BonusResource, LearningModule, WebinarConfig
from apps.lms.models import CourseEnrollment, LearningMaterial
from apps.notifications.models import EmailDispatchLog, SupportTicket
from apps.notifications.services import dispatch_confirmation_email
from common.authentication import issue_signed_token
from common.permissions import IsStudentOwner
from common.throttling import (
    PortalActionThrottle,
    check_rate_limit_with_retry,
    get_client_ip,
    rate_limited_response,
    reset_rate_limit,
)
from common.validators import AGE_GROUPS, PARTICIPANT_STATUSES, SESSION_DAYS, normalize_indian_mobile


def _resolve_student_registration(request) -> AdmissionRegistration | None:
    user = getattr(request, 'user', None)
    if not user or not getattr(user, 'is_authenticated', False):
        return None
    rid = getattr(user, 'registration_id', None)
    if rid:
        return AdmissionRegistration.objects.filter(id=rid).first()
    if getattr(user, 'email', None):
        return AdmissionRegistration.objects.filter(
            email=user.email.lower(),
            payment_status=AdmissionRegistration.STATUS_CONFIRMED,
        ).first()
    return None


def _build_student_portal_payload(reg: AdmissionRegistration) -> dict:
    config = WebinarConfig.objects.filter(singleton_key='active').first()
    bonuses = [b.to_frontend_dict() for b in BonusResource.objects.all().order_by('display_order')]
    latest_email = EmailDispatchLog.objects.filter(registration=reg).first()
    tickets = [t.to_frontend_dict() for t in SupportTicket.objects.filter(registration=reg)]
    enrollment = CourseEnrollment.objects.filter(registration=reg).select_related('course').first()
    modules = [m.to_frontend_dict() for m in LearningModule.objects.all().order_by('display_order')]
    materials = [m.to_dict() for m in LearningMaterial.objects.all()]
    assignments = [a.to_dict() for a in Assignment.objects.all()]
    submissions = [
        s.to_dict()
        for s in AssignmentSubmission.objects.select_related('assignment', 'registration').filter(registration=reg)
    ]
    attendance = [
        a.to_dict()
        for a in AttendanceRecord.objects.select_related('registration').filter(registration=reg)
    ]
    cert = Certificate.objects.filter(registration=reg).first()

    return {
        'registration': reg.to_safe_dict(),
        'webinarConfig': config.to_frontend_dict() if config else {},
        'bonuses': bonuses,
        'latestEmail': latest_email.to_frontend_dict() if latest_email else None,
        'tickets': tickets,
        'lms': {
            'enrollmentStatus': enrollment.status if enrollment else 'pending',
            'progressPercent': enrollment.progress_percent if enrollment else 0,
            'modules': modules,
            'materials': materials,
            'assignments': assignments,
            'submissions': submissions,
            'attendance': attendance,
            'certificate': cert.to_dict() if cert else None,
        },
    }


@method_decorator(csrf_exempt, name='dispatch')
class PortalLoginView(APIView):
    def post(self, request):
        ip = get_client_ip(request)
        clean_email = (request.data.get('email') or '').strip().lower()
        clean_secret = (request.data.get('password') or request.data.get('accessKey') or '').strip()

        allowed, _, retry_after = check_rate_limit_with_retry('portal_login', f'{ip}:{clean_email}', limit=12, window_seconds=300)
        if not allowed:
            return rate_limited_response(
                'Too many failed attempts. Please wait a few minutes and try again.',
                retry_after,
            )

        if not clean_email or not clean_secret:
            return Response(
                {'error': 'Enter your registered email ID and password (or Booking Code).'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        normalized_phone = normalize_indian_mobile(clean_secret)
        candidates = AdmissionRegistration.objects.filter(
            email=clean_email,
            payment_status=AdmissionRegistration.STATUS_CONFIRMED,
        )

        match = None
        for reg in candidates:
            pwd_ok = bool(reg.portal_password_hash and check_password(clean_secret, reg.portal_password_hash))
            code_ok = reg.registration_code.upper() == clean_secret.upper()
            phone_ok = len(normalized_phone) == 10 and reg.mobile == normalized_phone
            if pwd_ok or code_ok or phone_ok:
                match = reg
                break

        if not match:
            return Response(
                {
                    'error': 'Invalid email ID or password. Use the Email & Password you set in the checkout form (or your Booking Code from email).'
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )

        reset_rate_limit('portal_login', f'{ip}:{clean_email}')
        portal_token = issue_signed_token(
            role='STUDENT',
            user_id=match.user_id,
            registration_id=match.id,
            email=match.email,
        )
        payload = _build_student_portal_payload(match)
        payload['portalToken'] = portal_token
        return Response(payload)


@method_decorator(csrf_exempt, name='dispatch')
class PortalMeView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def get(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response(
                {'error': 'Please sign in to access your Student LMS Portal.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        self.check_object_permissions(request, reg)
        return Response(_build_student_portal_payload(reg))


@method_decorator(csrf_exempt, name='dispatch')
class PortalProfileView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def patch(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response({'error': 'Unauthorized.'}, status=status.HTTP_401_UNAUTHORIZED)
        self.check_object_permissions(request, reg)

        body = request.data if isinstance(request.data, dict) else {}
        if isinstance(body.get('fullName'), str):
            trimmed = body['fullName'].strip()
            if len(trimmed) < 2 or len(trimmed) > 100:
                return Response(
                    {'error': 'Full name must be between 2 and 100 characters.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            reg.full_name = trimmed
        if body.get('ageGroup') in AGE_GROUPS:
            reg.age_group = body['ageGroup']
        if body.get('currentStatus') in PARTICIPANT_STATUSES:
            reg.current_status = body['currentStatus']
        if isinstance(body.get('background'), str):
            reg.background = body['background'].strip()[:160]

        reg.save()
        return Response({'registration': reg.to_safe_dict()})


@method_decorator(csrf_exempt, name='dispatch')
class PortalChecklistView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def post(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response({'error': 'Unauthorized.'}, status=status.HTTP_401_UNAUTHORIZED)
        self.check_object_permissions(request, reg)

        item_id = (request.data.get('itemId') or '').strip()
        if not item_id or len(item_id) > 48:
            return Response({'error': 'Invalid checklist item.'}, status=status.HTTP_400_BAD_REQUEST)

        current = list(reg.checklist_completed_ids or [])
        if item_id in current:
            current.remove(item_id)
        else:
            current.append(item_id)
        reg.checklist_completed_ids = current
        reg.save(update_fields=['checklist_completed_ids'])

        # Recalculate progress percent cleanly
        pct = min(100, round((len(current) / 4) * 50))
        CourseEnrollment.objects.filter(registration=reg).update(progress_percent=pct)

        return Response({'checklistCompletedIds': reg.checklist_completed_ids})


@method_decorator(csrf_exempt, name='dispatch')
class PortalRescheduleView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def patch(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response({'error': 'Unauthorized.'}, status=status.HTTP_401_UNAUTHORIZED)
        self.check_object_permissions(request, reg)

        day = request.data.get('selectedSessionDay')
        if day not in SESSION_DAYS:
            return Response({'error': 'Choose either Saturday or Sunday.'}, status=status.HTTP_400_BAD_REQUEST)

        if reg.selected_session_day != day:
            reg.selected_session_day = day
            reg.rescheduled_count = (reg.rescheduled_count or 0) + 1
            reg.save(update_fields=['selected_session_day', 'rescheduled_count'])

        updated_email = dispatch_confirmation_email(reg, 'rescheduled')
        return Response({
            'registration': reg.to_safe_dict(),
            'latestEmail': updated_email,
        })

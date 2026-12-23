import base64
import hashlib
import hmac
import json
import time
from typing import Optional, Tuple

from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed

TOKEN_TTL_SECONDS = 60 * 60 * 24  # 24 hours


def _signing_key() -> bytes:
    return settings.SECRET_KEY.encode('utf-8')


def issue_signed_token(
    *,
    role: str,
    user_id: Optional[int] = None,
    registration_id: Optional[str] = None,
    email: str = '',
    ttl_seconds: int = TOKEN_TTL_SECONDS,
) -> str:
    payload = {
        'role': role,
        'uid': user_id,
        'rid': registration_id,
        'email': email,
        'exp': int(time.time()) + ttl_seconds,
    }
    raw = json.dumps(payload, separators=(',', ':')).encode('utf-8')
    b64 = base64.urlsafe_b64encode(raw).decode('ascii').rstrip('=')
    sig = hmac.new(_signing_key(), b64.encode('ascii'), hashlib.sha256).hexdigest()
    return f'{b64}.{sig}'


def verify_signed_token(token: str) -> Optional[dict]:
    if not token or '.' not in token:
        return None
    try:
        b64, sig = token.split('.', 1)
        expected = hmac.new(_signing_key(), b64.encode('ascii'), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        padded = b64 + '=' * (-len(b64) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded.encode('ascii')).decode('utf-8'))
        raw_exp = payload.get('exp', 0)
        if isinstance(raw_exp, bool) or not isinstance(raw_exp, (int, float)) or int(raw_exp) < int(time.time()):
            return None
        if payload.get('role') not in ('ADMIN', 'FACULTY', 'STUDENT'):
            return None
        return payload
    except Exception:
        return None


class TokenPrincipal:
    """Lightweight authenticated principal attached when signed Bearer token validates."""

    def __init__(self, payload: dict, user=None):
        self.payload = payload
        self.user = user
        self.role = payload.get('role', 'STUDENT')
        self.registration_id = payload.get('rid')
        self.email = payload.get('email', '')
        self.is_authenticated = True
        self.id = user.id if user else None
        self.pk = self.id


class SignedTokenAuthentication(BaseAuthentication):
    keyword = 'Bearer'

    def authenticate(self, request) -> Optional[Tuple[object, dict]]:
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        if not auth_header.startswith('Bearer '):
            return None
        raw_token = auth_header[7:].strip()
        payload = verify_signed_token(raw_token)
        if not payload:
            raise AuthenticationFailed('Invalid or expired authorization token.')

        user = None
        uid = payload.get('uid')
        if uid is not None:
            User = get_user_model()
            user = User.objects.filter(pk=uid, is_active=True).first()
            if not user:
                raise AuthenticationFailed('User account is inactive or missing.')
            if user.role != payload.get('role'):
                raise AuthenticationFailed('Account role has changed. Please sign in again.')

        principal = TokenPrincipal(payload=payload, user=user)
        return (principal, payload)

import os
import re
from pathlib import Path
from urllib.parse import urlparse
from django.conf import settings

AGE_GROUPS = ('18-20', '21-25', '26-30', '31-40', '40+')
PARTICIPANT_STATUSES = (
    'Student',
    'IT / Software',
    'Working Professional (Non-Tech)',
    'Freelancer',
    'Business Owner / Entrepreneur',
    'Job Seeker',
)
SESSION_DAYS = ('Saturday', 'Sunday')
OFFER_STATUSES = ('active', 'expired', 'closed')

EMAIL_REGEX = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')
INDIAN_MOBILE_REGEX = re.compile(r'^[6-9]\d{9}$')


def normalize_indian_mobile(raw: str) -> str:
    digits = re.sub(r'\D', '', raw or '')
    if len(digits) == 12 and digits.startswith('91'):
        return digits[2:]
    if len(digits) == 11 and digits.startswith('0'):
        return digits[1:]
    return digits


def is_valid_indian_mobile(raw: str) -> bool:
    return bool(INDIAN_MOBILE_REGEX.match(normalize_indian_mobile(raw)))


def is_valid_email(raw: str) -> bool:
    return bool(EMAIL_REGEX.match((raw or '').strip()))


def is_safe_http_url(raw: str) -> bool:
    if not raw or not isinstance(raw, str):
        return False
    try:
        parsed = urlparse(raw.strip())
        return parsed.scheme in ('https', 'http') and bool(parsed.netloc)
    except Exception:
        return False


def validate_registration_payload(data: dict) -> dict:
    errors = {}
    full_name = (data.get('fullName') or '').strip()
    if len(full_name) < 2:
        errors['fullName'] = 'Please enter your full name (at least 2 characters).'
    elif len(full_name) > 100:
        errors['fullName'] = 'Name must be 100 characters or fewer.'

    email = (data.get('email') or '').strip()
    if not is_valid_email(email):
        errors['email'] = 'Please enter a valid email address for your LMS Login ID and receipt.'

    mobile = (data.get('mobile') or '').strip()
    if not is_valid_indian_mobile(mobile):
        errors['mobile'] = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).'

    if data.get('ageGroup') not in AGE_GROUPS:
        errors['ageGroup'] = 'Please select your age group.'

    if data.get('currentStatus') not in PARTICIPANT_STATUSES:
        errors['currentStatus'] = 'Please select your profession.'

    if data.get('selectedSessionDay') not in SESSION_DAYS:
        errors['selectedSessionDay'] = 'Please pick either Saturday or Sunday for your 1-day pass.'

    pwd = (data.get('portalPassword') or '').strip()
    if len(pwd) < 6:
        errors['portalPassword'] = 'Create an LMS login password of at least 6 characters.'
    elif len(pwd) > 72:
        errors['portalPassword'] = 'Password must be 72 characters or fewer.'

    bg = (data.get('background') or '').strip()
    if len(bg) > 160:
        errors['background'] = 'Background summary must be 160 characters or fewer.'

    if not data.get('consentAccepted'):
        errors['consentAccepted'] = 'Please accept the privacy and communication terms to continue.'

    return errors


def validate_uploaded_file(uploaded_file) -> tuple[bool, str]:
    if not uploaded_file:
        return (False, 'No file supplied.')
    if uploaded_file.size <= 0:
        return (False, 'Uploaded file is empty.')
    if uploaded_file.size > settings.MAX_UPLOAD_BYTES:
        return (False, 'File size exceeds 10 MB limit.')
    raw_name = uploaded_file.name or ''
    if '\x00' in raw_name or '/' in raw_name or '\\' in raw_name:
        return (False, 'Invalid file name.')
    ext = os.path.splitext(raw_name)[1].lower()
    if ext not in settings.ALLOWED_MATERIAL_EXTENSIONS:
        return (False, f'Unsupported file extension "{ext}".')
    return (True, '')


def resolve_confined_media_path(relative_path: str) -> Path:
    base = Path(settings.MEDIA_ROOT).resolve()
    target = (base / relative_path).resolve()
    if not str(target).startswith(str(base) + os.sep) and target != base:
        raise ValueError('Unsafe file path rejected.')
    return target

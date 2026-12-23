import logging
import smtplib
import uuid
from email.message import EmailMessage
from django.conf import settings
from django.utils import timezone
from apps.courses.models import WebinarConfig
from apps.notifications.models import EmailDispatchLog

logger = logging.getLogger(__name__)


def get_session_date_for_day(config: WebinarConfig, day: str) -> str:
    return config.saturday_date if day == 'Saturday' else config.sunday_date


def dispatch_confirmation_email(registration, trigger: str = 'payment_confirmed') -> dict:
    config = WebinarConfig.objects.filter(singleton_key='active').first()
    if not config:
        return {}

    session_date_label = get_session_date_for_day(config, registration.selected_session_day)
    subject = (
        f'Seat Confirmed: AutoNeural AI Masterclass ({registration.selected_session_day}, {session_date_label})'
        if trigger != 'rescheduled'
        else f'Slot Rescheduled: AutoNeural AI Masterclass ({registration.selected_session_day}, {session_date_label})'
    )

    preview_lines = [
        f'Hi {registration.full_name},',
        f'Your seat for "{config.title}" is confirmed!',
        f'Booking Code: {registration.registration_code} · Amount Paid: ₹{registration.amount_inr} INR',
        f'Reserved Cohort: {registration.selected_session_day} · {session_date_label} at {config.schedule_time} ({config.duration_label} on {config.meeting_platform})',
        f'Student LMS Login ID: {registration.email} (Sign in at /student with your chosen password or Booking Code)',
        'All 3 fast-action bonuses (₹10,500 value) and your session joining link are waiting inside your portal.',
    ]

    channel = 'transactional_log'
    if settings.SMTP_HOST and settings.SMTP_USER and settings.SMTP_PASS:
        try:
            msg = EmailMessage()
            msg['Subject'] = subject
            msg['From'] = settings.SMTP_FROM
            msg['To'] = registration.email
            msg.set_content('\n\n'.join(preview_lines))
            with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=8) as server:
                server.starttls()
                server.login(settings.SMTP_USER, settings.SMTP_PASS)
                server.send_message(msg)
            channel = 'smtp'
        except Exception as exc:
            logger.warning('SMTP dispatch fell back to transactional_log: %s', exc.__class__.__name__)
            channel = 'transactional_log'

    now_iso = timezone.now().isoformat()
    log = EmailDispatchLog.objects.create(
        id=f'eml_{uuid.uuid4().hex[:10]}',
        registration=registration,
        registration_code=registration.registration_code,
        to_email=registration.email,
        from_email=settings.SMTP_FROM,
        subject=subject,
        session_day=registration.selected_session_day,
        session_date_label=session_date_label,
        session_time_label=config.schedule_time,
        preview_lines=preview_lines,
        sent_at_iso=now_iso,
        delivery_channel=channel,
        trigger=trigger,
    )
    return log.to_frontend_dict()

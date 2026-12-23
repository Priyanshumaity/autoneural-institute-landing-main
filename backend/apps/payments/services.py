import hashlib
import hmac
import secrets
import razorpay
from django.conf import settings
from django.db import IntegrityError, transaction
from django.utils import timezone

from apps.admissions.models import AdmissionRegistration
from apps.certificates.models import Certificate
from apps.courses.models import Course, WebinarConfig
from apps.lms.models import CourseEnrollment
from apps.notifications.services import dispatch_confirmation_email, get_session_date_for_day
from apps.payments.models import PaymentTransaction
from common.audit import log_audit_event
from common.authentication import issue_signed_token


def is_live_razorpay_configured() -> bool:
    key_id = settings.RAZORPAY_KEY_ID
    key_secret = settings.RAZORPAY_KEY_SECRET
    return bool(key_id and key_secret and not key_id.startswith('rzp_sandbox_demo'))


def get_razorpay_signing_secret() -> str:
    return settings.RAZORPAY_KEY_SECRET or settings.RAZORPAY_SANDBOX_FALLBACK_SECRET


def get_razorpay_webhook_secret() -> str:
    return settings.RAZORPAY_WEBHOOK_SECRET or get_razorpay_signing_secret()


def sign_razorpay_order_payment(order_id: str, payment_id: str, secret: str | None = None) -> str:
    sec = secret or get_razorpay_signing_secret()
    message = f'{order_id}|{payment_id}'.encode('utf-8')
    return hmac.new(sec.encode('utf-8'), message, hashlib.sha256).hexdigest()


def verify_razorpay_payment_signature(*, order_id: str, payment_id: str, signature: str, secret: str | None = None) -> bool:
    sec = secret or get_razorpay_signing_secret()
    if not order_id or not payment_id or not signature or not sec:
        return False
    expected = sign_razorpay_order_payment(order_id, payment_id, sec)
    return hmac.compare_digest(signature.strip(), expected)


def verify_razorpay_webhook_signature(raw_body: bytes, signature: str, secret: str | None = None) -> bool:
    sec = secret or get_razorpay_webhook_secret()
    if not raw_body or not signature or not sec:
        return False
    expected = hmac.new(sec.encode('utf-8'), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(signature.strip(), expected)


def create_gateway_order(*, amount_paise: int, currency: str, receipt: str, notes: dict | None = None) -> tuple[str, str]:
    """
    Creates an order on Razorpay API when live/test Razorpay credentials are configured;
    otherwise issues a deterministic cryptographic sandbox order ID exclusively from backend.
    Returns (order_id, gateway_mode).
    """
    if is_live_razorpay_configured():
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        order = client.order.create({
            'amount': amount_paise,
            'currency': currency,
            'receipt': receipt,
            'notes': notes or {},
        })
        return (order['id'], 'razorpay_live_api')

    sandbox_order_id = f'order_an_{secrets.token_hex(6)}'
    return (sandbox_order_id, 'razorpay_test_sandbox')


@transaction.atomic
def confirm_registration_after_payment(
    *,
    registration: AdmissionRegistration,
    payment_id: str,
    order_id: str,
    tx_notes: str = 'Payment verified via Razorpay HMAC-SHA256.',
    actor_role: str = 'SYSTEM',
    request=None,
) -> dict:
    config = WebinarConfig.objects.filter(singleton_key='active').first()
    locked_reg = AdmissionRegistration.objects.select_for_update().filter(pk=registration.pk).first()
    if locked_reg:
        registration = locked_reg
    already_confirmed = registration.payment_status == AdmissionRegistration.STATUS_CONFIRMED
    if registration.payment_status == AdmissionRegistration.STATUS_REFUNDED:
        return {
            'verified': False,
            'error': 'This registration has been refunded and cannot be re-confirmed.',
        }
    now_iso = timezone.now().isoformat()

    if not already_confirmed:
        registration.payment_status = AdmissionRegistration.STATUS_CONFIRMED
        registration.razorpay_payment_id = payment_id
        registration.confirmed_at_iso = now_iso
        registration.failure_reason = ''
        registration.save(
            update_fields=[
                'payment_status',
                'razorpay_payment_id',
                'confirmed_at_iso',
                'failure_reason',
            ]
        )

    tx = PaymentTransaction.objects.filter(
        registration=registration,
        razorpay_order_id=order_id,
    ).first()
    if tx:
        tx.razorpay_payment_id = payment_id
        tx.status = PaymentTransaction.STATUS_CAPTURED
        tx.signature_verified = True
        tx.notes = tx_notes
        tx.save(update_fields=['razorpay_payment_id', 'status', 'signature_verified', 'notes', 'updated_at'])
    else:
        PaymentTransaction.objects.create(
            registration=registration,
            razorpay_order_id=order_id,
            razorpay_payment_id=payment_id,
            amount_paise=registration.amount_inr * 100,
            currency=registration.currency,
            status=PaymentTransaction.STATUS_CAPTURED,
            gateway_mode='razorpay_live_api' if is_live_razorpay_configured() else 'razorpay_test_sandbox',
            signature_verified=True,
            notes=tx_notes,
        )

    # Activate LMS enrollment automatically ONLY after verified payment
    course = Course.objects.filter(is_active=True).first()
    if course:
        try:
            with transaction.atomic():
                enrollment, _ = CourseEnrollment.objects.get_or_create(
                    registration=registration,
                    defaults={
                        'user': registration.user,
                        'course': course,
                        'status': CourseEnrollment.STATUS_ACTIVE,
                        'activated_at': timezone.now(),
                    },
                )
        except IntegrityError:
            enrollment = CourseEnrollment.objects.filter(registration=registration).first()
        if enrollment and enrollment.status != CourseEnrollment.STATUS_ACTIVE:
            enrollment.status = CourseEnrollment.STATUS_ACTIVE
            enrollment.activated_at = timezone.now()
            enrollment.user = registration.user
            enrollment.save(update_fields=['status', 'activated_at', 'user'])

    # Reserve certificate record safely (idempotent under concurrent verify + webhook)
    if not Certificate.objects.filter(registration=registration).exists():
        try:
            with transaction.atomic():
                Certificate.objects.get_or_create(
                    registration=registration,
                    defaults={
                        'credential_code': f'AN-CERT-{registration.registration_code.replace("AN-", "")}',
                        'holder_name': registration.full_name,
                        'course_title': config.title if config else 'AI Productivity, Development & Business Automation',
                    },
                )
        except IntegrityError:
            pass

    if already_confirmed:
        from apps.notifications.models import EmailDispatchLog
        existing_log = EmailDispatchLog.objects.filter(registration=registration).order_by('-created_at').first()
        confirmation_email = existing_log.to_frontend_dict() if existing_log else {}
    else:
        confirmation_email = dispatch_confirmation_email(registration, 'payment_confirmed')

        log_audit_event(
            action='PAYMENT_CONFIRMED',
            actor_email=registration.email,
            actor_role=actor_role,
            target_type='AdmissionRegistration',
            target_id=registration.id,
            details={
                'order_id': order_id,
                'payment_id': payment_id,
                'amount_inr': registration.amount_inr,
            },
            request=request,
        )

    portal_token = issue_signed_token(
        role='STUDENT',
        user_id=registration.user_id,
        registration_id=registration.id,
        email=registration.email,
    )

    session_date = get_session_date_for_day(config, registration.selected_session_day) if config else 'Upcoming Weekend'
    return {
        'verified': True,
        'receiptNumber': f'RCPT-{registration.registration_code}',
        'portalToken': portal_token,
        'registration': registration.to_safe_dict(),
        'confirmationEmail': confirmation_email,
        'accessPacket': {
            'liveJoinUrl': config.live_join_url if config else '',
            'whatsappCommunityUrl': config.whatsapp_community_url if config else '',
            'resourceVaultUrl': '/student',
            'nextSessionDate': session_date,
        },
    }

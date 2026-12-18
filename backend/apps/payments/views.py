import json
import secrets
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from django.db import transaction
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.admissions.models import AdmissionRegistration
from apps.courses.models import Course, WebinarConfig
from apps.lms.models import CourseEnrollment
from apps.payments.models import PaymentTransaction, WebhookEvent
from apps.payments.services import (
    confirm_registration_after_payment,
    create_gateway_order,
    is_live_razorpay_configured,
    sign_razorpay_order_payment,
    verify_razorpay_payment_signature,
    verify_razorpay_webhook_signature,
)
from common.audit import log_audit_event
from common.permissions import IsAdminRole
from common.validators import normalize_indian_mobile, validate_registration_payload

User = get_user_model()


@method_decorator(csrf_exempt, name='dispatch')
class CreateOrderView(APIView):
    def post(self, request):
        body = request.data if isinstance(request.data, dict) else {}
        errors = validate_registration_payload(body)
        if errors:
            return Response(
                {'error': 'Please correct the highlighted fields.', 'fieldErrors': errors},
                status=status.HTTP_400_BAD_REQUEST,
            )

        config = WebinarConfig.objects.filter(singleton_key='active').first()
        if not config or config.offer_status != 'active':
            return Response(
                {'error': config.expired_message if config else 'Registrations are currently closed.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        clean_email = body['email'].strip().lower()
        clean_name = body['fullName'].strip()
        clean_mobile = normalize_indian_mobile(body['mobile'])
        raw_password = body['portalPassword'].strip()

        # Server-authoritative pricing (never trusts client-supplied amounts)
        amount_inr = int(config.offer_price_inr)
        amount_paise = amount_inr * 100
        currency = 'INR'

        with transaction.atomic():
            user, created = User.objects.get_or_create(
                email=clean_email,
                defaults={
                    'full_name': clean_name[:120],
                    'mobile': clean_mobile,
                    'role': User.ROLE_STUDENT,
                },
            )
            if created or user.role == User.ROLE_STUDENT:
                user.full_name = clean_name[:120]
                user.mobile = clean_mobile
                user.set_password(raw_password)
                user.save()

            reg_id = f'reg_{secrets.token_hex(5)}'
            reg_code = f'AN-2026-{secrets.token_hex(3).upper()}'

            order_id, gateway_mode = create_gateway_order(
                amount_paise=amount_paise,
                currency=currency,
                receipt=reg_code,
                notes={'registrationId': reg_id, 'sessionDay': body['selectedSessionDay']},
            )

            reg = AdmissionRegistration.objects.create(
                id=reg_id,
                registration_code=reg_code,
                user=user,
                full_name=clean_name,
                email=clean_email,
                mobile=clean_mobile,
                age_group=body['ageGroup'],
                current_status=body['currentStatus'],
                selected_session_day=body['selectedSessionDay'],
                background=(body.get('background') or '').strip()[:160],
                portal_password_hash=make_password(raw_password),
                consent_accepted=True,
                amount_inr=amount_inr,
                currency=currency,
                payment_status=AdmissionRegistration.STATUS_PENDING,
                razorpay_order_id=order_id,
                created_at_iso=timezone.now().isoformat(),
                checklist_completed_ids=[],
                rescheduled_count=0,
            )

            course = Course.objects.filter(is_active=True).first()
            if course:
                CourseEnrollment.objects.create(
                    registration=reg,
                    user=user,
                    course=course,
                    status=CourseEnrollment.STATUS_PENDING,
                )

            PaymentTransaction.objects.create(
                registration=reg,
                razorpay_order_id=order_id,
                amount_paise=amount_paise,
                currency=currency,
                status=PaymentTransaction.STATUS_CREATED,
                gateway_mode=gateway_mode,
                notes='Order initiated via Django backend',
            )

            log_audit_event(
                action='RAZORPAY_ORDER_CREATED',
                actor_email=clean_email,
                actor_role='STUDENT',
                target_type='AdmissionRegistration',
                target_id=reg.id,
                details={'orderId': order_id, 'amountPaise': amount_paise},
                request=request,
            )

        return Response({
            'registrationId': reg.id,
            'registrationCode': reg.registration_code,
            'orderId': order_id,
            'amountInr': amount_inr,
            'amountPaise': amount_paise,
            'currency': currency,
            'mode': gateway_mode,
            'prefill': {
                'name': reg.full_name,
                'email': reg.email,
                'contact': f'+91{reg.mobile}',
            },
        })


@method_decorator(csrf_exempt, name='dispatch')
class TestAuthorizeSandboxView(APIView):
    def post(self, request):
        if is_live_razorpay_configured():
            return Response(
                {'error': 'Test authorization is disabled when live Razorpay credentials are configured.'},
                status=status.HTTP_403_FORBIDDEN,
            )

        reg_id = (request.data.get('registrationId') or '').strip()
        order_id = (request.data.get('orderId') or '').strip()
        reg = AdmissionRegistration.objects.filter(id=reg_id, razorpay_order_id=order_id).first()
        if not reg:
            return Response({'error': 'Order record not found.'}, status=status.HTTP_404_NOT_FOUND)

        payment_id = f'pay_an_{secrets.token_hex(6)}'
        signature = sign_razorpay_order_payment(reg.razorpay_order_id, payment_id)
        return Response({
            'razorpayOrderId': reg.razorpay_order_id,
            'razorpayPaymentId': payment_id,
            'razorpaySignature': signature,
        })


@method_decorator(csrf_exempt, name='dispatch')
class VerifyPaymentView(APIView):
    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        order_id = (request.data.get('razorpayOrderId') or '').strip()
        payment_id = (request.data.get('razorpayPaymentId') or '').strip()
        signature = (request.data.get('razorpaySignature') or '').strip()

        reg = AdmissionRegistration.objects.filter(id=reg_id, razorpay_order_id=order_id).first()
        if not reg:
            return Response(
                {'verified': False, 'error': 'Registration order not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Verify HMAC-SHA256 cryptographic signature strictly on Django backend
        if not verify_razorpay_payment_signature(
            order_id=order_id,
            payment_id=payment_id,
            signature=signature,
        ):
            reg.payment_status = AdmissionRegistration.STATUS_FAILED
            reg.failure_reason = 'Cryptographic signature verification failed.'
            reg.save(update_fields=['payment_status', 'failure_reason'])
            PaymentTransaction.objects.filter(registration=reg, razorpay_order_id=order_id).update(
                status=PaymentTransaction.STATUS_FAILED,
                signature_verified=False,
                notes='Signature mismatch rejected',
            )
            log_audit_event(
                action='PAYMENT_SIGNATURE_FAILED',
                actor_email=reg.email,
                actor_role='STUDENT',
                target_type='AdmissionRegistration',
                target_id=reg.id,
                details={'orderId': order_id, 'paymentId': payment_id},
                request=request,
            )
            return Response(
                {'verified': False, 'error': 'Invalid payment signature.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        result = confirm_registration_after_payment(
            registration=reg,
            payment_id=payment_id,
            order_id=order_id,
            request=request,
        )
        return Response(result)


@method_decorator(csrf_exempt, name='dispatch')
class RetryOrderView(APIView):
    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        reg = AdmissionRegistration.objects.filter(id=reg_id).first()
        if not reg:
            return Response({'error': 'Registration record not found.'}, status=status.HTTP_404_NOT_FOUND)
        if reg.payment_status == AdmissionRegistration.STATUS_CONFIRMED:
            return Response({'error': 'Registration is already confirmed.'}, status=status.HTTP_400_BAD_REQUEST)

        amount_paise = reg.amount_inr * 100
        new_order_id, gateway_mode = create_gateway_order(
            amount_paise=amount_paise,
            currency=reg.currency,
            receipt=reg.registration_code,
            notes={'registrationId': reg.id, 'retry': 'true'},
        )
        reg.razorpay_order_id = new_order_id
        reg.payment_status = AdmissionRegistration.STATUS_PENDING
        reg.failure_reason = ''
        reg.save(update_fields=['razorpay_order_id', 'payment_status', 'failure_reason'])

        PaymentTransaction.objects.create(
            registration=reg,
            razorpay_order_id=new_order_id,
            amount_paise=amount_paise,
            currency=reg.currency,
            status=PaymentTransaction.STATUS_CREATED,
            gateway_mode=gateway_mode,
            notes='Retry order created',
        )

        return Response({
            'registrationId': reg.id,
            'registrationCode': reg.registration_code,
            'orderId': new_order_id,
            'amountInr': reg.amount_inr,
            'amountPaise': amount_paise,
            'currency': reg.currency,
            'mode': gateway_mode,
            'prefill': {
                'name': reg.full_name,
                'email': reg.email,
                'contact': f'+91{reg.mobile}',
            },
        })


@method_decorator(csrf_exempt, name='dispatch')
class MarkFailedView(APIView):
    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        reason = (request.data.get('reason') or 'Checkout cancelled before completion.').strip()[:260]
        reg = AdmissionRegistration.objects.filter(id=reg_id).first()
        if reg and reg.payment_status != AdmissionRegistration.STATUS_CONFIRMED:
            reg.payment_status = AdmissionRegistration.STATUS_FAILED
            reg.failure_reason = reason
            reg.save(update_fields=['payment_status', 'failure_reason'])
            PaymentTransaction.objects.filter(
                registration=reg,
                razorpay_order_id=reg.razorpay_order_id,
                status__in=[PaymentTransaction.STATUS_CREATED, PaymentTransaction.STATUS_PENDING],
            ).update(status=PaymentTransaction.STATUS_FAILED, notes=reason)
        return Response({'ok': True})


@method_decorator(csrf_exempt, name='dispatch')
class RazorpayWebhookView(APIView):
    """
    Verifies X-Razorpay-Signature against exact raw request bytes, ensures idempotency,
    validates amount/currency/order match, and updates registration & enrollment state.
    """
    authentication_classes = []

    def post(self, request):
        raw_body = request.body
        sig_header = request.META.get('HTTP_X_RAZORPAY_SIGNATURE', '')
        if not verify_razorpay_webhook_signature(raw_body, sig_header):
            return Response({'error': 'Invalid webhook signature.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            payload = json.loads(raw_body.decode('utf-8'))
        except Exception:
            return Response({'error': 'Invalid JSON payload.'}, status=status.HTTP_400_BAD_REQUEST)

        event_name = payload.get('event', '')
        event_id = request.META.get('HTTP_X_RAZORPAY_EVENT_ID', '') or f"{event_name}:{payload.get('created_at', '')}:{sig_header[:16]}"

        if WebhookEvent.objects.filter(event_key=event_id).exists():
            return Response({'status': 'already_processed', 'idempotent': True})

        payment_entity = (payload.get('payload') or {}).get('payment', {}).get('entity', {})
        refund_entity = (payload.get('payload') or {}).get('refund', {}).get('entity', {})
        order_entity = (payload.get('payload') or {}).get('order', {}).get('entity', {})

        order_id = payment_entity.get('order_id') or order_entity.get('id') or ''
        payment_id = payment_entity.get('id') or refund_entity.get('payment_id') or ''

        reg = AdmissionRegistration.objects.filter(razorpay_order_id=order_id).first()
        if not reg and payment_id:
            reg = AdmissionRegistration.objects.filter(razorpay_payment_id=payment_id).first()

        with transaction.atomic():
            WebhookEvent.objects.create(
                event_key=event_id[:140],
                event_name=event_name[:80],
                razorpay_order_id=order_id[:100],
                razorpay_payment_id=payment_id[:100],
                payload=payload,
            )

            if not reg:
                return Response({'status': 'ignored_unknown_order'})

            expected_paise = reg.amount_inr * 100
            if event_name in ('payment.captured', 'order.paid'):
                paid_amount = int(payment_entity.get('amount') or order_entity.get('amount_paid') or 0)
                paid_currency = (payment_entity.get('currency') or order_entity.get('currency') or '').upper()
                if paid_amount != expected_paise or paid_currency != reg.currency.upper():
                    log_audit_event(
                        action='WEBHOOK_AMOUNT_MISMATCH',
                        actor_role='WEBHOOK',
                        target_type='AdmissionRegistration',
                        target_id=reg.id,
                        details={'paid_amount': paid_amount, 'expected': expected_paise, 'currency': paid_currency},
                        request=request,
                    )
                    return Response({'error': 'Amount or currency mismatch.'}, status=status.HTTP_400_BAD_REQUEST)

                confirm_registration_after_payment(
                    registration=reg,
                    payment_id=payment_id or reg.razorpay_payment_id,
                    order_id=order_id or reg.razorpay_order_id,
                    tx_notes=f'Verified via Razorpay webhook ({event_name})',
                    actor_role='WEBHOOK',
                    request=request,
                )

            elif event_name == 'payment.failed':
                if reg.payment_status != AdmissionRegistration.STATUS_CONFIRMED:
                    reg.payment_status = AdmissionRegistration.STATUS_FAILED
                    reg.failure_reason = payment_entity.get('error_description') or 'Payment failed in webhook.'
                    reg.save(update_fields=['payment_status', 'failure_reason'])
                    PaymentTransaction.objects.filter(registration=reg, razorpay_order_id=order_id).update(
                        razorpay_payment_id=payment_id,
                        status=PaymentTransaction.STATUS_FAILED,
                        notes=reg.failure_reason[:260],
                    )

            elif event_name in ('refund.created', 'refund.processed'):
                refund_id = refund_entity.get('id', '')
                reg.payment_status = AdmissionRegistration.STATUS_REFUNDED
                reg.save(update_fields=['payment_status'])
                CourseEnrollment.objects.filter(registration=reg).update(status=CourseEnrollment.STATUS_REVOKED)
                PaymentTransaction.objects.create(
                    registration=reg,
                    razorpay_order_id=reg.razorpay_order_id,
                    razorpay_payment_id=payment_id or reg.razorpay_payment_id,
                    razorpay_refund_id=refund_id,
                    amount_paise=int(refund_entity.get('amount') or expected_paise),
                    currency=reg.currency,
                    status=PaymentTransaction.STATUS_REFUNDED,
                    signature_verified=True,
                    notes=f'Refund processed via webhook ({event_name})',
                )
                log_audit_event(
                    action='PAYMENT_REFUNDED',
                    actor_email=reg.email,
                    actor_role='WEBHOOK',
                    target_type='AdmissionRegistration',
                    target_id=reg.id,
                    details={'refundId': refund_id},
                    request=request,
                )

        return Response({'status': 'processed', 'event': event_name})


@method_decorator(csrf_exempt, name='dispatch')
class AdminRefundPaymentView(APIView):
    permission_classes = [IsAdminRole]

    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        reason = (request.data.get('reason') or 'Refunded by administrator').strip()[:200]
        reg = AdmissionRegistration.objects.filter(id=reg_id).first()
        if not reg:
            return Response({'error': 'Registration not found.'}, status=status.HTTP_404_NOT_FOUND)
        if reg.payment_status != AdmissionRegistration.STATUS_CONFIRMED:
            return Response({'error': 'Only confirmed payments can be refunded.'}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            refund_id = f'rfnd_an_{secrets.token_hex(5)}'
            reg.payment_status = AdmissionRegistration.STATUS_REFUNDED
            reg.failure_reason = reason
            reg.save(update_fields=['payment_status', 'failure_reason'])
            CourseEnrollment.objects.filter(registration=reg).update(status=CourseEnrollment.STATUS_REVOKED)
            if hasattr(reg, 'certificate'):
                reg.certificate.revoked = True
                reg.certificate.save(update_fields=['revoked'])
            PaymentTransaction.objects.create(
                registration=reg,
                razorpay_order_id=reg.razorpay_order_id,
                razorpay_payment_id=reg.razorpay_payment_id,
                razorpay_refund_id=refund_id,
                amount_paise=reg.amount_inr * 100,
                currency=reg.currency,
                status=PaymentTransaction.STATUS_REFUNDED,
                signature_verified=True,
                notes=reason,
            )
            log_audit_event(
                action='ADMIN_REFUND_ISSUED',
                actor_email=getattr(request.user, 'email', ''),
                actor_role='ADMIN',
                target_type='AdmissionRegistration',
                target_id=reg.id,
                details={'refundId': refund_id, 'reason': reason},
                request=request,
            )
        return Response({'ok': True, 'refundId': refund_id, 'registration': reg.to_safe_dict()})

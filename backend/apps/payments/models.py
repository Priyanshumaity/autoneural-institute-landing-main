from django.db import models
from apps.admissions.models import AdmissionRegistration


class PaymentTransaction(models.Model):
    STATUS_CREATED = 'created'
    STATUS_PENDING = 'pending'
    STATUS_CAPTURED = 'captured'
    STATUS_FAILED = 'failed'
    STATUS_REFUNDED = 'refunded'
    STATUS_CHOICES = [
        (STATUS_CREATED, 'Created'),
        (STATUS_PENDING, 'Pending'),
        (STATUS_CAPTURED, 'Captured'),
        (STATUS_FAILED, 'Failed'),
        (STATUS_REFUNDED, 'Refunded'),
    ]

    registration = models.ForeignKey(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='transactions',
    )
    razorpay_order_id = models.CharField(max_length=100, db_index=True)
    razorpay_payment_id = models.CharField(max_length=100, blank=True, default='')
    razorpay_refund_id = models.CharField(max_length=100, blank=True, default='')
    amount_paise = models.PositiveIntegerField()
    currency = models.CharField(max_length=10, default='INR')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_CREATED, db_index=True)
    gateway_mode = models.CharField(max_length=40, default='razorpay_test_sandbox')
    signature_verified = models.BooleanField(default=False)
    notes = models.CharField(max_length=260, blank=True, default='')
    raw_metadata = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'ait_payment_transactions'
        ordering = ['-created_at']

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'registrationId': self.registration_id,
            'registrationCode': self.registration.registration_code,
            'razorpayOrderId': self.razorpay_order_id,
            'razorpayPaymentId': self.razorpay_payment_id or None,
            'razorpayRefundId': self.razorpay_refund_id or None,
            'amountPaise': self.amount_paise,
            'amountInr': round(self.amount_paise / 100),
            'currency': self.currency,
            'status': self.status,
            'gatewayMode': self.gateway_mode,
            'signatureVerified': self.signature_verified,
            'notes': self.notes,
            'createdAt': self.created_at.isoformat(),
        }


class WebhookEvent(models.Model):
    """Stores processed Razorpay webhook event IDs / hashes to guarantee idempotency."""
    event_key = models.CharField(max_length=140, unique=True, db_index=True)
    event_name = models.CharField(max_length=80)
    razorpay_order_id = models.CharField(max_length=100, blank=True, default='')
    razorpay_payment_id = models.CharField(max_length=100, blank=True, default='')
    payload = models.JSONField(default=dict)
    processed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_webhook_events'

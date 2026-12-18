from django.conf import settings
from django.db import models


class AdmissionRegistration(models.Model):
    STATUS_PENDING = 'pending'
    STATUS_CONFIRMED = 'confirmed'
    STATUS_FAILED = 'failed'
    STATUS_REFUNDED = 'refunded'
    PAYMENT_STATUS_CHOICES = [
        (STATUS_PENDING, 'Pending'),
        (STATUS_CONFIRMED, 'Confirmed'),
        (STATUS_FAILED, 'Failed'),
        (STATUS_REFUNDED, 'Refunded'),
    ]

    id = models.CharField(primary_key=True, max_length=64)
    registration_code = models.CharField(max_length=40, unique=True, db_index=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='registrations',
    )
    full_name = models.CharField(max_length=120)
    email = models.EmailField(max_length=254, db_index=True)
    mobile = models.CharField(max_length=20)
    age_group = models.CharField(max_length=20)
    current_status = models.CharField(max_length=80)
    selected_session_day = models.CharField(max_length=20)
    background = models.CharField(max_length=160, blank=True, default='')
    portal_password_hash = models.CharField(max_length=256, blank=True, default='')
    consent_accepted = models.BooleanField(default=True)

    amount_inr = models.PositiveIntegerField(default=9)
    currency = models.CharField(max_length=10, default='INR')
    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS_CHOICES,
        default=STATUS_PENDING,
        db_index=True,
    )
    razorpay_order_id = models.CharField(max_length=100, db_index=True)
    razorpay_payment_id = models.CharField(max_length=100, blank=True, default='')
    failure_reason = models.CharField(max_length=260, blank=True, default='')
    confirmed_at_iso = models.CharField(max_length=64, blank=True, default='')
    created_at_iso = models.CharField(max_length=64)
    created_at = models.DateTimeField(auto_now_add=True)

    checklist_completed_ids = models.JSONField(default=list)
    rescheduled_count = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = 'ait_registrations'
        ordering = ['-created_at']

    def to_safe_dict(self) -> dict:
        data = {
            'id': self.id,
            'registrationCode': self.registration_code,
            'fullName': self.full_name,
            'email': self.email,
            'mobile': self.mobile,
            'ageGroup': self.age_group,
            'currentStatus': self.current_status,
            'selectedSessionDay': self.selected_session_day,
            'background': self.background,
            'consentAccepted': self.consent_accepted,
            'amountInr': self.amount_inr,
            'paymentStatus': self.payment_status,
            'razorpayOrderId': self.razorpay_order_id,
            'razorpayPaymentId': self.razorpay_payment_id or None,
            'failureReason': self.failure_reason or None,
            'confirmedAtIso': self.confirmed_at_iso or None,
            'createdAtIso': self.created_at_iso,
            'checklistCompletedIds': self.checklist_completed_ids or [],
            'rescheduledCount': self.rescheduled_count,
        }
        return data

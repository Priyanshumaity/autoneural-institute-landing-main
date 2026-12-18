from django.db import models
from apps.admissions.models import AdmissionRegistration


class EmailDispatchLog(models.Model):
    id = models.CharField(primary_key=True, max_length=64)
    registration = models.ForeignKey(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='email_logs',
    )
    registration_code = models.CharField(max_length=40)
    to_email = models.EmailField(max_length=254)
    from_email = models.CharField(max_length=200)
    subject = models.CharField(max_length=200)
    session_day = models.CharField(max_length=20)
    session_date_label = models.CharField(max_length=80)
    session_time_label = models.CharField(max_length=80)
    preview_lines = models.JSONField(default=list)
    sent_at_iso = models.CharField(max_length=64)
    delivery_channel = models.CharField(max_length=40, default='transactional_log')
    trigger = models.CharField(max_length=40, default='payment_confirmed')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_email_logs'
        ordering = ['-created_at']

    def to_frontend_dict(self) -> dict:
        return {
            'id': self.id,
            'registrationId': self.registration_id,
            'registrationCode': self.registration_code,
            'toEmail': self.to_email,
            'fromEmail': self.from_email,
            'subject': self.subject,
            'sessionDay': self.session_day,
            'sessionDateLabel': self.session_date_label,
            'sessionTimeLabel': self.session_time_label,
            'previewLines': self.preview_lines,
            'sentAtIso': self.sent_at_iso,
            'deliveryChannel': self.delivery_channel,
            'trigger': self.trigger,
        }


class SupportTicket(models.Model):
    id = models.CharField(primary_key=True, max_length=64)
    registration = models.ForeignKey(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='support_tickets',
    )
    student_name = models.CharField(max_length=120)
    student_email = models.EmailField(max_length=254)
    topic = models.CharField(max_length=80)
    message = models.TextField()
    created_at_iso = models.CharField(max_length=64)
    status = models.CharField(max_length=20, default='open')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_support_tickets'
        ordering = ['-created_at']

    def to_frontend_dict(self) -> dict:
        return {
            'id': self.id,
            'registrationId': self.registration_id,
            'studentName': self.student_name,
            'studentEmail': self.student_email,
            'topic': self.topic,
            'message': self.message,
            'createdAtIso': self.created_at_iso,
            'status': self.status,
        }

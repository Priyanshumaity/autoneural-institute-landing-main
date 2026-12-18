from django.db import models
from apps.admissions.models import AdmissionRegistration


class AttendanceRecord(models.Model):
    STATUS_PRESENT = 'present'
    STATUS_ABSENT = 'absent'
    STATUS_EXCUSED = 'excused'
    STATUS_CHOICES = [
        (STATUS_PRESENT, 'Present'),
        (STATUS_ABSENT, 'Absent'),
        (STATUS_EXCUSED, 'Excused'),
    ]

    registration = models.ForeignKey(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='attendance_records',
    )
    session_label = models.CharField(max_length=120)
    session_day = models.CharField(max_length=20)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_PRESENT)
    completion_percent = models.PositiveIntegerField(default=100)
    marked_by = models.CharField(max_length=120, blank=True, default='')
    marked_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'ait_attendance_records'
        ordering = ['-marked_at']

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'registrationId': self.registration_id,
            'studentName': self.registration.full_name,
            'registrationCode': self.registration.registration_code,
            'sessionLabel': self.session_label,
            'sessionDay': self.session_day,
            'status': self.status,
            'completionPercent': self.completion_percent,
            'markedBy': self.marked_by,
            'markedAt': self.marked_at.isoformat(),
        }

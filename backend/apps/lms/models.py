from django.conf import settings
from django.db import models
from apps.admissions.models import AdmissionRegistration
from apps.courses.models import Course


class CourseEnrollment(models.Model):
    STATUS_PENDING = 'pending'
    STATUS_ACTIVE = 'active'
    STATUS_REVOKED = 'revoked'
    STATUS_CHOICES = [
        (STATUS_PENDING, 'Pending'),
        (STATUS_ACTIVE, 'Active'),
        (STATUS_REVOKED, 'Revoked'),
    ]

    registration = models.OneToOneField(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='enrollment',
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='enrollments',
    )
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_PENDING)
    progress_percent = models.PositiveIntegerField(default=0)
    enrolled_at = models.DateTimeField(auto_now_add=True)
    activated_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'ait_lms_enrollments'


class LearningMaterial(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='materials')
    title = models.CharField(max_length=160)
    description = models.TextField(blank=True, default='')
    file_name = models.CharField(max_length=200)
    relative_path = models.CharField(max_length=300)
    mime_type = models.CharField(max_length=120, default='application/octet-stream')
    size_bytes = models.PositiveIntegerField(default=0)
    uploaded_by_email = models.CharField(max_length=254, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_learning_materials'
        ordering = ['-created_at']

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'courseId': self.course_id,
            'title': self.title,
            'description': self.description,
            'fileName': self.file_name,
            'sizeBytes': self.size_bytes,
            'createdAt': self.created_at.isoformat(),
        }

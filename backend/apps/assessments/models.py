from django.db import models
from apps.admissions.models import AdmissionRegistration
from apps.courses.models import Course


class Assignment(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='assignments')
    title = models.CharField(max_length=180)
    instructions = models.TextField()
    max_score = models.PositiveIntegerField(default=100)
    due_label = models.CharField(max_length=80, default='End of Weekend Cohort')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_assignments'

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'courseId': self.course_id,
            'title': self.title,
            'instructions': self.instructions,
            'maxScore': self.max_score,
            'dueLabel': self.due_label,
        }


class AssignmentSubmission(models.Model):
    STATUS_SUBMITTED = 'submitted'
    STATUS_REVIEWED = 'reviewed'
    STATUS_CHOICES = [
        (STATUS_SUBMITTED, 'Submitted'),
        (STATUS_REVIEWED, 'Reviewed'),
    ]

    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='submissions')
    registration = models.ForeignKey(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='submissions',
    )
    submission_url = models.URLField(max_length=500, blank=True, default='')
    notes = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_SUBMITTED)
    score = models.PositiveIntegerField(null=True, blank=True)
    faculty_feedback = models.TextField(blank=True, default='')
    reviewed_by = models.CharField(max_length=120, blank=True, default='')
    submitted_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'ait_assignment_submissions'
        ordering = ['-submitted_at']

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'assignmentId': self.assignment_id,
            'assignmentTitle': self.assignment.title,
            'registrationId': self.registration_id,
            'studentName': self.registration.full_name,
            'submissionUrl': self.submission_url,
            'notes': self.notes,
            'status': self.status,
            'score': self.score,
            'facultyFeedback': self.faculty_feedback,
            'reviewedBy': self.reviewed_by,
            'submittedAt': self.submitted_at.isoformat(),
        }

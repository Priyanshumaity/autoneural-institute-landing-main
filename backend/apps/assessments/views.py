from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.assessments.models import Assignment, AssignmentSubmission
from apps.lms.models import CourseEnrollment
from apps.students.views import _resolve_student_registration
from common.audit import log_audit_event
from common.permissions import IsFacultyOrAdminRole, IsStudentOwner
from common.throttling import AdminActionThrottle, PortalActionThrottle
from common.validators import is_safe_http_url


@method_decorator(csrf_exempt, name='dispatch')
class StudentSubmissionView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def post(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response({'error': 'Unauthorized.'}, status=status.HTTP_401_UNAUTHORIZED)
        self.check_object_permissions(request, reg)

        raw_assignment_id = request.data.get('assignmentId')
        assignment = None
        if raw_assignment_id not in (None, ''):
            if isinstance(raw_assignment_id, bool):
                return Response({'error': 'Invalid assignment ID.'}, status=status.HTTP_400_BAD_REQUEST)
            try:
                assignment_pk = int(raw_assignment_id)
            except (TypeError, ValueError):
                return Response({'error': 'Invalid assignment ID.'}, status=status.HTTP_400_BAD_REQUEST)
            assignment = Assignment.objects.filter(pk=assignment_pk).first()
        if not assignment:
            assignment = Assignment.objects.first()
        if not assignment:
            return Response({'error': 'Assignment not found.'}, status=status.HTTP_404_NOT_FOUND)

        notes = (request.data.get('notes') or '').strip()
        sub_url = (request.data.get('submissionUrl') or '').strip()
        if len(notes) < 5:
            return Response({'error': 'Please describe your workflow or project build (min 5 characters).'}, status=status.HTTP_400_BAD_REQUEST)
        if sub_url and not is_safe_http_url(sub_url):
            return Response({'error': 'Submission URL must start with https:// or http://.'}, status=status.HTTP_400_BAD_REQUEST)

        sub = AssignmentSubmission.objects.create(
            assignment=assignment,
            registration=reg,
            submission_url=sub_url,
            notes=notes[:2000],
            status=AssignmentSubmission.STATUS_SUBMITTED,
        )
        CourseEnrollment.objects.filter(registration=reg, progress_percent__lt=85).update(progress_percent=85)
        return Response({'submission': sub.to_dict()}, status=status.HTTP_201_CREATED)


@method_decorator(csrf_exempt, name='dispatch')
class FacultyGradeSubmissionView(APIView):
    permission_classes = [IsFacultyOrAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        raw_sub_id = request.data.get('submissionId')
        if isinstance(raw_sub_id, bool):
            return Response({'error': 'Invalid submission ID.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            sub_id = int(raw_sub_id)
        except (TypeError, ValueError):
            return Response({'error': 'Invalid submission ID.'}, status=status.HTTP_400_BAD_REQUEST)
        sub = AssignmentSubmission.objects.select_related('assignment', 'registration').filter(pk=sub_id).first()
        if not sub:
            return Response({'error': 'Submission not found.'}, status=status.HTTP_404_NOT_FOUND)

        try:
            score = int(request.data.get('score', 0))
        except Exception:
            score = -1
        if score < 0 or score > sub.assignment.max_score:
            return Response({'error': f'Score must be between 0 and {sub.assignment.max_score}.'}, status=status.HTTP_400_BAD_REQUEST)

        feedback = (request.data.get('facultyFeedback') or '').strip()[:1000]
        sub.score = score
        sub.faculty_feedback = feedback
        sub.status = AssignmentSubmission.STATUS_REVIEWED
        sub.reviewed_by = getattr(request.user, 'email', 'Faculty Reviewer')
        sub.reviewed_at = timezone.now()
        sub.save()

        log_audit_event(
            action='ASSIGNMENT_GRADED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role=getattr(request.user, 'role', 'FACULTY'),
            target_type='AssignmentSubmission',
            target_id=str(sub.id),
            details={'score': score},
            request=request,
        )
        return Response({'submission': sub.to_dict()})

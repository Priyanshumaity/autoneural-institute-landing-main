import uuid
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.admissions.models import AdmissionRegistration
from apps.notifications.models import SupportTicket
from apps.notifications.services import dispatch_confirmation_email
from apps.students.views import _resolve_student_registration
from common.audit import log_audit_event
from common.permissions import IsAdminRole, IsStudentOwner
from common.throttling import AdminActionThrottle, PortalActionThrottle


@method_decorator(csrf_exempt, name='dispatch')
class PortalSupportView(APIView):
    permission_classes = [IsStudentOwner]
    throttle_classes = [PortalActionThrottle]

    def post(self, request):
        reg = _resolve_student_registration(request)
        if not reg:
            return Response({'error': 'Unauthorized.'}, status=status.HTTP_401_UNAUTHORIZED)
        self.check_object_permissions(request, reg)

        topic = (request.data.get('topic') or 'Workshop Doubt').strip()[:80]
        message = (request.data.get('message') or '').strip()
        if len(message) < 5 or len(message) > 1000:
            return Response(
                {'error': 'Please write at least 5 characters describing your question.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        ticket = SupportTicket.objects.create(
            id=f'tkt_{uuid.uuid4().hex[:8]}',
            registration=reg,
            student_name=reg.full_name,
            student_email=reg.email,
            topic=topic,
            message=message,
            created_at_iso=timezone.now().isoformat(),
            status='open',
        )
        return Response({'ticket': ticket.to_frontend_dict()})


@method_decorator(csrf_exempt, name='dispatch')
class AdminResendEmailView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        reg = AdmissionRegistration.objects.filter(id=reg_id).first()
        if not reg:
            return Response({'error': 'Registration not found.'}, status=status.HTTP_404_NOT_FOUND)

        email_log = dispatch_confirmation_email(reg, 'admin_resend')
        log_audit_event(
            action='ADMIN_RESEND_EMAIL',
            actor_email=getattr(request.user, 'email', ''),
            actor_role='ADMIN',
            target_type='AdmissionRegistration',
            target_id=reg.id,
            request=request,
        )
        return Response({'email': email_log, 'registration': reg.to_safe_dict()})

from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.admissions.models import AdmissionRegistration
from apps.certificates.models import Certificate
from common.audit import log_audit_event
from common.permissions import IsAdminRole
from common.throttling import AdminActionThrottle, CertVerifyThrottle


@method_decorator(csrf_exempt, name='dispatch')
class CertificateVerifyPublicView(APIView):
    throttle_classes = [CertVerifyThrottle]

    def get(self, request, credential_code: str):
        cert = Certificate.objects.select_related('registration').filter(
            credential_code__iexact=credential_code.strip()
        ).first()
        if not cert or cert.revoked or cert.registration.payment_status != AdmissionRegistration.STATUS_CONFIRMED:
            return Response({'valid': False, 'error': 'Certificate not found or revoked.'}, status=status.HTTP_404_NOT_FOUND)
        return Response({'valid': True, 'certificate': cert.to_dict()})


@method_decorator(csrf_exempt, name='dispatch')
class AdminCertificateRevokeView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        code = (request.data.get('credentialCode') or '').strip()
        revoked = bool(request.data.get('revoked', True))
        cert = Certificate.objects.filter(credential_code__iexact=code).first()
        if not cert:
            return Response({'error': 'Certificate not found.'}, status=status.HTTP_404_NOT_FOUND)
        cert.revoked = revoked
        cert.save(update_fields=['revoked'])
        log_audit_event(
            action='CERTIFICATE_STATUS_CHANGED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role='ADMIN',
            target_type='Certificate',
            target_id=cert.credential_code,
            details={'revoked': revoked},
            request=request,
        )
        return Response({'certificate': cert.to_dict()})

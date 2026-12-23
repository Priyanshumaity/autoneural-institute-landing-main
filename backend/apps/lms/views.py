import os
import uuid
from django.http import FileResponse
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.courses.models import Course
from apps.lms.models import LearningMaterial
from common.audit import log_audit_event
from common.permissions import IsFacultyOrAdminRole
from common.throttling import PortalActionThrottle
from common.validators import resolve_confined_media_path, validate_uploaded_file


@method_decorator(csrf_exempt, name='dispatch')
class LearningMaterialListUploadView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    throttle_classes = [PortalActionThrottle]

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsFacultyOrAdminRole()]
        return [IsAuthenticated()]

    def get(self, request):
        materials = [m.to_dict() for m in LearningMaterial.objects.all()]
        return Response({'materials': materials})

    def post(self, request):
        uploaded = request.FILES.get('file')
        ok, err = validate_uploaded_file(uploaded)
        if not ok:
            return Response({'error': err}, status=status.HTTP_400_BAD_REQUEST)

        title = (request.data.get('title') or uploaded.name).strip()[:160]
        description = (request.data.get('description') or '').strip()[:500]
        course = Course.objects.filter(is_active=True).first()
        if not course:
            return Response({'error': 'No active course found.'}, status=status.HTTP_404_NOT_FOUND)

        ext = os.path.splitext(uploaded.name or '')[1].lower()
        safe_rel = f'materials/{uuid.uuid4().hex}{ext}'
        dest_path = resolve_confined_media_path(safe_rel)
        dest_path.parent.mkdir(parents=True, exist_ok=True)
        with open(dest_path, 'wb') as out:
            for chunk in uploaded.chunks():
                out.write(chunk)

        mat = LearningMaterial.objects.create(
            course=course,
            title=title,
            description=description,
            file_name=os.path.basename(uploaded.name or f'resource{ext}')[:200],
            relative_path=safe_rel,
            mime_type=getattr(uploaded, 'content_type', 'application/octet-stream')[:120],
            size_bytes=uploaded.size,
            uploaded_by_email=getattr(request.user, 'email', ''),
        )
        log_audit_event(
            action='LMS_MATERIAL_UPLOADED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role=getattr(request.user, 'role', 'FACULTY'),
            target_type='LearningMaterial',
            target_id=str(mat.id),
            details={'fileName': mat.file_name, 'sizeBytes': mat.size_bytes},
            request=request,
        )
        return Response({'material': mat.to_dict()}, status=status.HTTP_201_CREATED)


class LearningMaterialDownloadView(APIView):
    permission_classes = [IsAuthenticated]
    throttle_classes = [PortalActionThrottle]

    def get(self, request, material_id: int):
        mat = LearningMaterial.objects.filter(pk=material_id).first()
        if not mat:
            return Response({'error': 'Material not found.'}, status=status.HTTP_404_NOT_FOUND)

        try:
            file_path = resolve_confined_media_path(mat.relative_path)
        except ValueError:
            return Response({'error': 'Invalid file path.'}, status=status.HTTP_400_BAD_REQUEST)

        if not file_path.exists():
            return Response({'error': 'File not found on storage.'}, status=status.HTTP_404_NOT_FOUND)

        return FileResponse(open(file_path, 'rb'), as_attachment=True, filename=mat.file_name)

from django.contrib.auth import get_user_model
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.faculty.models import FacultyProfile
from common.audit import log_audit_event
from common.permissions import IsAdminRole
from common.throttling import AdminActionThrottle
from common.validators import is_valid_email

User = get_user_model()


@method_decorator(csrf_exempt, name='dispatch')
class AdminFacultyManageView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def get(self, request):
        mentors = [f.to_frontend_dict() for f in FacultyProfile.objects.all().order_by('display_order')]
        accounts = [
            {'id': u.id, 'email': u.email, 'fullName': u.full_name, 'isActive': u.is_active}
            for u in User.objects.filter(role=User.ROLE_FACULTY).order_by('-date_joined')
        ]
        return Response({'mentors': mentors, 'facultyAccounts': accounts})

    def post(self, request):
        email = (request.data.get('email') or '').strip().lower()
        full_name = (request.data.get('fullName') or '').strip()
        password = (request.data.get('password') or '').strip()
        if not is_valid_email(email) or len(full_name) < 2 or len(password) < 6:
            return Response(
                {'error': 'Provide a valid email, full name (min 2 chars), and password (min 6 chars).'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if User.objects.filter(email=email).exists():
            return Response({'error': 'A user with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)

        faculty_user = User.objects.create_user(
            email=email,
            password=password,
            role=User.ROLE_FACULTY,
            full_name=full_name[:120],
        )
        log_audit_event(
            action='FACULTY_ACCOUNT_CREATED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role='ADMIN',
            target_type='User',
            target_id=str(faculty_user.id),
            details={'email': email},
            request=request,
        )
        return Response(
            {
                'facultyAccount': {
                    'id': faculty_user.id,
                    'email': faculty_user.email,
                    'fullName': faculty_user.full_name,
                    'isActive': faculty_user.is_active,
                }
            },
            status=status.HTTP_201_CREATED,
        )

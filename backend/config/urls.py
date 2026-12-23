from django.conf import settings
from django.contrib import admin
from django.urls import re_path
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.views import (
    AdminAuthStatusView,
    AdminBootstrapView,
    AdminLoginView,
    AdminMfaSetupView,
    AdminMfaToggleView,
    AuthMeView,
    UnifiedAuthLoginView,
)
from apps.assessments.views import FacultyGradeSubmissionView, StudentSubmissionView
from apps.attendance.views import (
    AdminOverviewView,
    AdminReportsAnalyticsView,
    FacultyAttendanceMarkView,
    FacultyDashboardView,
)
from apps.certificates.views import AdminCertificateRevokeView, CertificateVerifyPublicView
from apps.courses.views import AdminConfigUpdateView, AdminCourseListCreateView, PublicBootstrapView
from apps.faculty.views import AdminFacultyManageView
from apps.lms.views import LearningMaterialDownloadView, LearningMaterialListUploadView
from apps.notifications.views import AdminResendEmailView, PortalSupportView
from apps.payments.views import (
    AdminRefundPaymentView,
    CreateOrderView,
    MarkFailedView,
    RazorpayWebhookView,
    RetryOrderView,
    TestAuthorizeSandboxView,
    VerifyPaymentView,
)
from apps.students.views import (
    PortalChecklistView,
    PortalLoginView,
    PortalMeView,
    PortalProfileView,
    PortalRescheduleView,
)
from common.db import check_database_health, ensure_db_configured
from common.throttling import PublicReadThrottle

# Ensure SQLite WAL/busy_timeout/foreign_keys pragmas & connection_created receiver are active
ensure_db_configured()


class HealthCheckView(APIView):
    throttle_classes = [PublicReadThrottle]

    def get(self, request):
        user = getattr(request, 'user', None)
        is_admin = bool(
            user
            and getattr(user, 'is_authenticated', False)
            and getattr(user, 'role', None) == 'ADMIN'
        )
        want_detail = is_admin and str(request.query_params.get('detail', '')).lower() in ('1', 'true', 'yes')
        try:
            db_health = check_database_health(include_tables=want_detail)
            healthy = db_health.get('status') == 'healthy'
            payload = {
                'status': 'ok' if healthy else 'degraded',
                'backend': 'django-drf',
                'database': db_health,
            }
            if is_admin:
                payload['fallbackActive'] = bool(getattr(settings, 'DATABASE_FALLBACK_REASON', None))
            return Response(
                payload,
                status=status.HTTP_200_OK if healthy else status.HTTP_503_SERVICE_UNAVAILABLE,
            )
        except Exception:
            return Response(
                {
                    'status': 'error',
                    'backend': 'django-drf',
                    'database': {
                        'status': 'unavailable',
                    },
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )


urlpatterns = [
    re_path(r'^django-admin/', admin.site.urls),
    re_path(r'^api/health/?$', HealthCheckView.as_view(), name='health'),

    # Public bootstrap
    re_path(r'^api/public/bootstrap/?$', PublicBootstrapView.as_view(), name='public-bootstrap'),

    # Unified RBAC authentication
    re_path(r'^api/auth/login/?$', UnifiedAuthLoginView.as_view(), name='auth-login'),
    re_path(r'^api/auth/me/?$', AuthMeView.as_view(), name='auth-me'),

    # Admin auth, MFA & overview/control
    re_path(r'^api/admin/auth-status/?$', AdminAuthStatusView.as_view(), name='admin-auth-status'),
    re_path(r'^api/admin/bootstrap/?$', AdminBootstrapView.as_view(), name='admin-bootstrap'),
    re_path(r'^api/admin/login/?$', AdminLoginView.as_view(), name='admin-login'),
    re_path(r'^api/admin/mfa/setup/?$', AdminMfaSetupView.as_view(), name='admin-mfa-setup'),
    re_path(r'^api/admin/mfa/toggle/?$', AdminMfaToggleView.as_view(), name='admin-mfa-toggle'),
    re_path(r'^api/admin/overview/?$', AdminOverviewView.as_view(), name='admin-overview'),
    re_path(r'^api/admin/config/?$', AdminConfigUpdateView.as_view(), name='admin-config'),
    re_path(r'^api/admin/courses/?$', AdminCourseListCreateView.as_view(), name='admin-courses'),
    re_path(r'^api/admin/faculty/?$', AdminFacultyManageView.as_view(), name='admin-faculty'),
    re_path(r'^api/admin/resend-email/?$', AdminResendEmailView.as_view(), name='admin-resend-email'),
    re_path(r'^api/admin/payments/refund/?$', AdminRefundPaymentView.as_view(), name='admin-refund'),
    re_path(r'^api/admin/certificates/revoke/?$', AdminCertificateRevokeView.as_view(), name='admin-cert-revoke'),
    re_path(r'^api/admin/reports/analytics/?$', AdminReportsAnalyticsView.as_view(), name='admin-analytics'),

    # Razorpay payment & webhook flow
    re_path(r'^api/payments/create-order/?$', CreateOrderView.as_view(), name='payments-create-order'),
    re_path(r'^api/payments/test-authorize/?$', TestAuthorizeSandboxView.as_view(), name='payments-test-authorize'),
    re_path(r'^api/payments/verify/?$', VerifyPaymentView.as_view(), name='payments-verify'),
    re_path(r'^api/payments/retry-order/?$', RetryOrderView.as_view(), name='payments-retry-order'),
    re_path(r'^api/payments/mark-failed/?$', MarkFailedView.as_view(), name='payments-mark-failed'),
    re_path(r'^api/payments/webhook/?$', RazorpayWebhookView.as_view(), name='payments-webhook'),

    # Student portal & LMS isolation
    re_path(r'^api/portal/login/?$', PortalLoginView.as_view(), name='portal-login'),
    re_path(r'^api/portal/me/?$', PortalMeView.as_view(), name='portal-me'),
    re_path(r'^api/portal/profile/?$', PortalProfileView.as_view(), name='portal-profile'),
    re_path(r'^api/portal/checklist/?$', PortalChecklistView.as_view(), name='portal-checklist'),
    re_path(r'^api/portal/reschedule/?$', PortalRescheduleView.as_view(), name='portal-reschedule'),
    re_path(r'^api/portal/support/?$', PortalSupportView.as_view(), name='portal-support'),

    # LMS materials, assessments, attendance, faculty & certificates
    re_path(r'^api/lms/materials/?$', LearningMaterialListUploadView.as_view(), name='lms-materials'),
    re_path(r'^api/lms/materials/(?P<material_id>\d+)/download/?$', LearningMaterialDownloadView.as_view(), name='lms-material-download'),
    re_path(r'^api/assessments/submit/?$', StudentSubmissionView.as_view(), name='assessments-submit'),
    re_path(r'^api/faculty/overview/?$', FacultyDashboardView.as_view(), name='faculty-overview'),
    re_path(r'^api/faculty/attendance/?$', FacultyAttendanceMarkView.as_view(), name='faculty-attendance'),
    re_path(r'^api/faculty/grade/?$', FacultyGradeSubmissionView.as_view(), name='faculty-grade'),
    re_path(r'^api/certificates/verify/(?P<credential_code>[A-Za-z0-9\-_]+)/?$', CertificateVerifyPublicView.as_view(), name='certificate-verify'),
]

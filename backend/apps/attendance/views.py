from django.db.models import Avg, Count, Sum
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import AuditLog, User
from apps.admissions.models import AdmissionRegistration
from apps.assessments.models import Assignment, AssignmentSubmission
from apps.attendance.models import AttendanceRecord
from apps.certificates.models import Certificate
from apps.courses.models import BonusResource, Course, WebinarConfig
from apps.faculty.models import FacultyProfile
from apps.lms.models import CourseEnrollment, LearningMaterial
from apps.notifications.models import EmailDispatchLog, SupportTicket
from apps.payments.models import PaymentTransaction
from common.audit import log_audit_event
from common.permissions import IsAdminRole, IsFacultyOrAdminRole
from common.throttling import AdminActionThrottle


def _compute_analytics_summary() -> dict:
    total_regs = AdmissionRegistration.objects.count()
    confirmed_qs = AdmissionRegistration.objects.filter(payment_status=AdmissionRegistration.STATUS_CONFIRMED)
    confirmed_count = confirmed_qs.count()
    pending_count = AdmissionRegistration.objects.filter(payment_status=AdmissionRegistration.STATUS_PENDING).count()
    failed_count = AdmissionRegistration.objects.filter(payment_status=AdmissionRegistration.STATUS_FAILED).count()
    refunded_count = AdmissionRegistration.objects.filter(payment_status=AdmissionRegistration.STATUS_REFUNDED).count()

    revenue_inr = confirmed_qs.aggregate(total=Sum('amount_inr'))['total'] or 0
    avg_progress = CourseEnrollment.objects.filter(status=CourseEnrollment.STATUS_ACTIVE).aggregate(avg=Avg('progress_percent'))['avg'] or 0
    sat_count = confirmed_qs.filter(selected_session_day='Saturday').count()
    sun_count = confirmed_qs.filter(selected_session_day='Sunday').count()

    profession_breakdown = list(
        confirmed_qs.values('current_status').annotate(count=Count('id')).order_by('-count')
    )
    return {
        'totalRegistrations': total_regs,
        'confirmedSeats': confirmed_count,
        'pendingOrders': pending_count,
        'failedPayments': failed_count,
        'refundedPayments': refunded_count,
        'verifiedRevenueInr': int(revenue_inr),
        'averageLmsProgress': round(float(avg_progress), 1),
        'saturdayCohortCount': sat_count,
        'sundayCohortCount': sun_count,
        'professionBreakdown': profession_breakdown,
    }


@method_decorator(csrf_exempt, name='dispatch')
class AdminOverviewView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def get(self, request):
        config = WebinarConfig.objects.filter(singleton_key='active').first()
        trainers = [t.to_frontend_dict() for t in FacultyProfile.objects.all().order_by('display_order')]
        bonuses = [b.to_frontend_dict() for b in BonusResource.objects.all().order_by('display_order')]
        registrations = [r.to_safe_dict() for r in AdmissionRegistration.objects.all().order_by('-created_at')]
        email_logs = [e.to_frontend_dict() for e in EmailDispatchLog.objects.all().order_by('-created_at')[:100]]
        support_tickets = [t.to_frontend_dict() for t in SupportTicket.objects.all().order_by('-created_at')[:100]]
        transactions = [tx.to_dict() for tx in PaymentTransaction.objects.select_related('registration').all()[:100]]
        courses = [c.to_dict() for c in Course.objects.all().order_by('-created_at')]
        materials = [m.to_dict() for m in LearningMaterial.objects.all()[:100]]
        assignments = [a.to_dict() for a in Assignment.objects.all()]
        submissions = [s.to_dict() for s in AssignmentSubmission.objects.select_related('assignment', 'registration').all()[:100]]
        attendance = [a.to_dict() for a in AttendanceRecord.objects.select_related('registration').all()[:100]]
        certificates = [c.to_dict() for c in Certificate.objects.select_related('registration').all()[:100]]
        faculty_accounts = [
            {'id': u.id, 'email': u.email, 'fullName': u.full_name, 'isActive': u.is_active}
            for u in User.objects.filter(role=User.ROLE_FACULTY).order_by('-date_joined')
        ]
        audit_logs = [
            {
                'id': log.id,
                'action': log.action,
                'actorEmail': log.actor_email,
                'actorRole': log.actor_role,
                'targetType': log.target_type,
                'targetId': log.target_id,
                'details': log.details,
                'createdAt': log.created_at.isoformat(),
            }
            for log in AuditLog.objects.all()[:60]
        ]

        return Response({
            'webinarConfig': config.to_frontend_dict() if config else {},
            'trainers': trainers,
            'bonuses': bonuses,
            'registrations': registrations,
            'emailLogs': email_logs,
            'supportTickets': support_tickets,
            'transactions': transactions,
            'courses': courses,
            'materials': materials,
            'assignments': assignments,
            'submissions': submissions,
            'attendanceRecords': attendance,
            'certificates': certificates,
            'facultyAccounts': faculty_accounts,
            'auditLogs': audit_logs,
            'analytics': _compute_analytics_summary(),
        })


@method_decorator(csrf_exempt, name='dispatch')
class AdminReportsAnalyticsView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def get(self, request):
        return Response({'analytics': _compute_analytics_summary()})


@method_decorator(csrf_exempt, name='dispatch')
class FacultyDashboardView(APIView):
    permission_classes = [IsFacultyOrAdminRole]
    throttle_classes = [AdminActionThrottle]

    def get(self, request):
        confirmed_students = [
            r.to_safe_dict()
            for r in AdmissionRegistration.objects.filter(payment_status=AdmissionRegistration.STATUS_CONFIRMED).order_by('-created_at')
        ]
        submissions = [
            s.to_dict()
            for s in AssignmentSubmission.objects.select_related('assignment', 'registration').all()[:100]
        ]
        attendance = [
            a.to_dict()
            for a in AttendanceRecord.objects.select_related('registration').all()[:100]
        ]
        materials = [m.to_dict() for m in LearningMaterial.objects.all()[:50]]
        assignments = [a.to_dict() for a in Assignment.objects.all()]
        return Response({
            'facultyEmail': getattr(request.user, 'email', ''),
            'students': confirmed_students,
            'submissions': submissions,
            'attendanceRecords': attendance,
            'materials': materials,
            'assignments': assignments,
        })


@method_decorator(csrf_exempt, name='dispatch')
class FacultyAttendanceMarkView(APIView):
    permission_classes = [IsFacultyOrAdminRole]
    throttle_classes = [AdminActionThrottle]

    def post(self, request):
        reg_id = (request.data.get('registrationId') or '').strip()
        reg = AdmissionRegistration.objects.filter(id=reg_id).first()
        if not reg:
            return Response({'error': 'Student registration not found.'}, status=status.HTTP_404_NOT_FOUND)

        status_val = request.data.get('status', AttendanceRecord.STATUS_PRESENT)
        if status_val not in (AttendanceRecord.STATUS_PRESENT, AttendanceRecord.STATUS_ABSENT, AttendanceRecord.STATUS_EXCUSED):
            return Response({'error': 'Invalid attendance status.'}, status=status.HTTP_400_BAD_REQUEST)

        session_label = (request.data.get('sessionLabel') or f'{reg.selected_session_day} Live Masterclass').strip()[:120]
        raw_completion = request.data.get('completionPercent', 100 if status_val == 'present' else 0)
        if isinstance(raw_completion, bool):
            return Response({'error': 'completionPercent must be a valid integer.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            completion = max(0, min(100, int(raw_completion)))
        except (TypeError, ValueError):
            return Response({'error': 'completionPercent must be a valid integer.'}, status=status.HTTP_400_BAD_REQUEST)

        record, _ = AttendanceRecord.objects.update_or_create(
            registration=reg,
            session_label=session_label,
            defaults={
                'session_day': reg.selected_session_day,
                'status': status_val,
                'completion_percent': completion,
                'marked_by': getattr(request.user, 'email', 'Faculty'),
            },
        )
        CourseEnrollment.objects.filter(registration=reg).update(progress_percent=completion)

        log_audit_event(
            action='ATTENDANCE_MARKED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role=getattr(request.user, 'role', 'FACULTY'),
            target_type='AdmissionRegistration',
            target_id=reg.id,
            details={'status': status_val, 'completionPercent': completion},
            request=request,
        )
        return Response({'attendance': record.to_dict()})

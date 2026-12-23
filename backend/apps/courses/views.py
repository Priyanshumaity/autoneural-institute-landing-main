from datetime import datetime, timezone as dt_timezone
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.courses.models import BonusResource, Course, LearningModule, WebinarConfig
from apps.faculty.models import FacultyProfile
from common.audit import log_audit_event
from common.permissions import IsAdminRole
from common.throttling import AdminActionThrottle, PublicReadThrottle
from common.validators import OFFER_STATUSES, is_safe_http_url


@method_decorator(csrf_exempt, name='dispatch')
class PublicBootstrapView(APIView):
    throttle_classes = [PublicReadThrottle]

    def get(self, request):
        config = WebinarConfig.objects.filter(singleton_key='active').first()
        trainers = [t.to_frontend_dict() for t in FacultyProfile.objects.all().order_by('display_order')]
        bonuses = [b.to_frontend_dict() for b in BonusResource.objects.all().order_by('display_order')]
        modules = [m.to_frontend_dict() for m in LearningModule.objects.all().order_by('display_order')]
        courses = [c.to_dict() for c in Course.objects.filter(is_active=True)]
        return Response({
            'serverTimeIso': timezone.now().isoformat(),
            'webinarConfig': config.to_frontend_dict() if config else {},
            'trainers': trainers,
            'bonuses': bonuses,
            'modules': modules,
            'courses': courses,
        })


@method_decorator(csrf_exempt, name='dispatch')
class AdminConfigUpdateView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def put(self, request):
        patch = request.data
        if not isinstance(patch, dict):
            return Response({'error': 'Invalid configuration payload.'}, status=status.HTTP_400_BAD_REQUEST)

        config = WebinarConfig.objects.filter(singleton_key='active').first()
        if not config:
            return Response({'error': 'Webinar configuration missing.'}, status=status.HTTP_404_NOT_FOUND)

        if isinstance(patch.get('title'), str) and len(patch['title'].strip()) >= 3:
            config.title = patch['title'].strip()[:160]
        if isinstance(patch.get('checkoutTitle'), str) and len(patch['checkoutTitle'].strip()) >= 3:
            config.checkout_title = patch['checkoutTitle'].strip()[:160]

        if isinstance(patch.get('offerPriceInr'), (int, float)):
            val = round(float(patch['offerPriceInr']))
            if 1 <= val <= 50000:
                config.offer_price_inr = val

        if isinstance(patch.get('originalPriceInr'), (int, float)):
            val = round(float(patch['originalPriceInr']))
            if 1 <= val <= 200000:
                config.original_price_inr = val

        if isinstance(patch.get('gstLabel'), str):
            config.gst_label = patch['gstLabel'].strip()[:40]
        if isinstance(patch.get('gstNote'), str):
            config.gst_note = patch['gstNote'].strip()[:240]
        if isinstance(patch.get('saturdayDate'), str) and len(patch['saturdayDate'].strip()) >= 3:
            config.saturday_date = patch['saturdayDate'].strip()[:60]
        if isinstance(patch.get('sundayDate'), str) and len(patch['sundayDate'].strip()) >= 3:
            config.sunday_date = patch['sundayDate'].strip()[:60]
        if isinstance(patch.get('scheduleDays'), str) and len(patch['scheduleDays'].strip()) >= 3:
            config.schedule_days = patch['scheduleDays'].strip()[:80]
        if isinstance(patch.get('scheduleTime'), str) and len(patch['scheduleTime'].strip()) >= 3:
            config.schedule_time = patch['scheduleTime'].strip()[:60]
        if isinstance(patch.get('durationLabel'), str) and len(patch['durationLabel'].strip()) >= 2:
            config.duration_label = patch['durationLabel'].strip()[:40]
        if isinstance(patch.get('meetingPlatform'), str) and len(patch['meetingPlatform'].strip()) >= 2:
            config.meeting_platform = patch['meetingPlatform'].strip()[:40]

        if isinstance(patch.get('liveJoinUrl'), str) and patch['liveJoinUrl'].strip():
            if not is_safe_http_url(patch['liveJoinUrl']):
                return Response(
                    {'error': 'Live Join URL must start with https:// or http://.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            config.live_join_url = patch['liveJoinUrl'].strip()

        if isinstance(patch.get('whatsappCommunityUrl'), str) and patch['whatsappCommunityUrl'].strip():
            if not is_safe_http_url(patch['whatsappCommunityUrl']):
                return Response(
                    {'error': 'Community URL must start with https:// or http://.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            config.whatsapp_community_url = patch['whatsappCommunityUrl'].strip()

        if isinstance(patch.get('showJoiningLink'), bool):
            config.show_joining_link = patch['showJoiningLink']

        if isinstance(patch.get('countdownDeadlineIso'), str):
            raw_iso = patch['countdownDeadlineIso'].strip()
            try:
                parsed = datetime.fromisoformat(raw_iso.replace('Z', '+00:00'))
                config.countdown_deadline_iso = parsed.astimezone(dt_timezone.utc).isoformat().replace('+00:00', 'Z')
            except Exception:
                pass

        if patch.get('offerStatus') in OFFER_STATUSES:
            config.offer_status = patch['offerStatus']
        if isinstance(patch.get('expiredMessage'), str):
            config.expired_message = patch['expiredMessage'].strip()[:260]

        config.next_session_date = config.sunday_date
        config.save()

        # Sync primary course metadata
        Course.objects.filter(is_active=True).update(
            price_inr=config.offer_price_inr,
            duration_label=config.duration_label,
        )

        log_audit_event(
            action='WEBINAR_CONFIG_UPDATED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role='ADMIN',
            target_type='WebinarConfig',
            target_id='active',
            details={'offerPriceInr': config.offer_price_inr, 'offerStatus': config.offer_status},
            request=request,
        )
        return Response({'webinarConfig': config.to_frontend_dict()})


@method_decorator(csrf_exempt, name='dispatch')
class AdminCourseListCreateView(APIView):
    permission_classes = [IsAdminRole]
    throttle_classes = [AdminActionThrottle]

    def get(self, request):
        return Response({'courses': [c.to_dict() for c in Course.objects.all().order_by('-created_at')]})

    def post(self, request):
        title = (request.data.get('title') or '').strip()
        slug = (request.data.get('slug') or '').strip().lower()
        if len(title) < 3 or len(slug) < 3:
            return Response({'error': 'Title and slug (min 3 chars) are required.'}, status=status.HTTP_400_BAD_REQUEST)
        if Course.objects.filter(slug=slug).exists():
            return Response({'error': 'A course with that slug already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        raw_price = request.data.get('priceInr', 9)
        if isinstance(raw_price, bool):
            return Response({'error': 'priceInr must be a valid integer.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            price_inr = max(1, int(raw_price))
        except (TypeError, ValueError):
            return Response({'error': 'priceInr must be a valid integer.'}, status=status.HTTP_400_BAD_REQUEST)
        course = Course.objects.create(
            slug=slug[:80],
            title=title[:180],
            description=(request.data.get('description') or '').strip(),
            price_inr=price_inr,
            duration_label=(request.data.get('durationLabel') or '2 hrs').strip()[:40],
            is_active=bool(request.data.get('isActive', True)),
        )
        log_audit_event(
            action='COURSE_CREATED',
            actor_email=getattr(request.user, 'email', ''),
            actor_role='ADMIN',
            target_type='Course',
            target_id=str(course.id),
            request=request,
        )
        return Response({'course': course.to_dict()}, status=status.HTTP_201_CREATED)

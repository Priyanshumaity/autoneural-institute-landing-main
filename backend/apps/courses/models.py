from django.db import models


class WebinarConfig(models.Model):
    singleton_key = models.CharField(max_length=32, unique=True, default='active')
    title = models.CharField(max_length=160)
    checkout_title = models.CharField(max_length=160)
    original_price_inr = models.PositiveIntegerField(default=5000)
    offer_price_inr = models.PositiveIntegerField(default=9)
    gst_label = models.CharField(max_length=40, default='+ GST')
    gst_note = models.CharField(max_length=240, blank=True, default='')
    schedule_days = models.CharField(max_length=80, default='Saturday or Sunday (Pick 1 Day)')
    saturday_date = models.CharField(max_length=60, default='Sat, 19 Dec 2026')
    sunday_date = models.CharField(max_length=60, default='Sun, 20 Dec 2026')
    schedule_time = models.CharField(max_length=60, default='3:00 PM IST')
    duration_label = models.CharField(max_length=40, default='2 hrs')
    meeting_platform = models.CharField(max_length=40, default='Zoom')
    live_join_url = models.URLField(max_length=500, default='https://zoom.us/j/autoneural-ai-cohort')
    whatsapp_community_url = models.URLField(max_length=500, default='https://chat.whatsapp.com/autoneural-ai-cohort')
    show_joining_link = models.BooleanField(default=False)
    next_session_date = models.CharField(max_length=60, default='Sun, 20 Dec 2026')
    countdown_deadline_iso = models.CharField(max_length=64, default='2026-12-19T09:30:00.000Z')
    offer_status = models.CharField(
        max_length=20,
        choices=[('active', 'active'), ('expired', 'expired'), ('closed', 'closed')],
        default='active',
    )
    expired_message = models.CharField(max_length=260, blank=True, default='')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'ait_webinar_config'

    def to_frontend_dict(self) -> dict:
        return {
            'title': self.title,
            'checkoutTitle': self.checkout_title,
            'originalPriceInr': self.original_price_inr,
            'offerPriceInr': self.offer_price_inr,
            'gstLabel': self.gst_label,
            'gstNote': self.gst_note,
            'scheduleDays': self.schedule_days,
            'saturdayDate': self.saturday_date,
            'sundayDate': self.sunday_date,
            'scheduleTime': self.schedule_time,
            'durationLabel': self.duration_label,
            'meetingPlatform': self.meeting_platform,
            'liveJoinUrl': self.live_join_url,
            'whatsappCommunityUrl': self.whatsapp_community_url,
            'showJoiningLink': self.show_joining_link,
            'nextSessionDate': self.next_session_date,
            'countdownDeadlineIso': self.countdown_deadline_iso,
            'offerStatus': self.offer_status,
            'expiredMessage': self.expired_message,
        }


class Course(models.Model):
    slug = models.SlugField(unique=True, max_length=80)
    title = models.CharField(max_length=180)
    description = models.TextField(blank=True, default='')
    price_inr = models.PositiveIntegerField(default=9)
    duration_label = models.CharField(max_length=40, default='2 hrs')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_courses'

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'slug': self.slug,
            'title': self.title,
            'description': self.description,
            'priceInr': self.price_inr,
            'durationLabel': self.duration_label,
            'isActive': self.is_active,
        }


class LearningModule(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='modules', null=True, blank=True)
    number = models.CharField(max_length=10)
    title = models.CharField(max_length=160)
    summary = models.TextField()
    outcomes = models.JSONField(default=list)
    tools_covered = models.JSONField(default=list)
    display_order = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = 'ait_learning_modules'
        ordering = ['display_order']

    def to_frontend_dict(self) -> dict:
        return {
            'id': self.id,
            'number': self.number,
            'title': self.title,
            'summary': self.summary,
            'outcomes': self.outcomes,
            'toolsCovered': self.tools_covered,
        }


class BonusResource(models.Model):
    id = models.CharField(primary_key=True, max_length=64)
    code = models.CharField(max_length=24)
    title = models.CharField(max_length=160)
    subtitle = models.CharField(max_length=200)
    description = models.TextField()
    deliverables = models.JSONField(default=list)
    format_label = models.CharField(max_length=80)
    included_label = models.CharField(max_length=60, default='Included Free')
    footnote = models.CharField(max_length=240, blank=True, default='')
    display_order = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = 'ait_bonuses'
        ordering = ['display_order']

    def to_frontend_dict(self) -> dict:
        data = {
            'id': self.id,
            'code': self.code,
            'title': self.title,
            'subtitle': self.subtitle,
            'description': self.description,
            'deliverables': self.deliverables,
            'formatLabel': self.format_label,
            'includedLabel': self.included_label,
            'displayOrder': self.display_order,
        }
        if self.footnote:
            data['footnote'] = self.footnote
        return data

from django.contrib import admin
from apps.courses.models import BonusResource, Course, LearningModule, WebinarConfig


@admin.register(WebinarConfig)
class WebinarConfigAdmin(admin.ModelAdmin):
    list_display = ('singleton_key', 'title', 'offer_price_inr', 'offer_status', 'saturday_date', 'sunday_date')


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('slug', 'title', 'price_inr', 'is_active', 'created_at')
    list_filter = ('is_active',)


@admin.register(BonusResource)
class BonusResourceAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'title', 'format_label', 'included_label')


@admin.register(LearningModule)
class LearningModuleAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'number', 'title')

from django.contrib import admin
from apps.lms.models import CourseEnrollment, LearningMaterial


@admin.register(CourseEnrollment)
class CourseEnrollmentAdmin(admin.ModelAdmin):
    list_display = ('registration', 'course', 'status', 'progress_percent', 'enrolled_at')
    list_filter = ('status',)


@admin.register(LearningMaterial)
class LearningMaterialAdmin(admin.ModelAdmin):
    list_display = ('title', 'file_name', 'course', 'size_bytes', 'created_at')

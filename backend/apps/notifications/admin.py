from django.contrib import admin
from apps.notifications.models import EmailDispatchLog, SupportTicket


@admin.register(EmailDispatchLog)
class EmailDispatchLogAdmin(admin.ModelAdmin):
    list_display = ('registration_code', 'to_email', 'trigger', 'delivery_channel', 'created_at')
    list_filter = ('trigger', 'delivery_channel')
    search_fields = ('registration_code', 'to_email', 'subject')
    ordering = ('-created_at',)


@admin.register(SupportTicket)
class SupportTicketAdmin(admin.ModelAdmin):
    list_display = ('id', 'student_name', 'student_email', 'topic', 'status', 'created_at')
    list_filter = ('status',)
    search_fields = ('student_name', 'student_email', 'topic', 'message')
    ordering = ('-created_at',)

from django.contrib import admin
from apps.admissions.models import AdmissionRegistration


@admin.register(AdmissionRegistration)
class AdmissionRegistrationAdmin(admin.ModelAdmin):
    list_display = (
        'registration_code',
        'full_name',
        'email',
        'mobile',
        'age_group',
        'current_status',
        'selected_session_day',
        'amount_inr',
        'payment_status',
        'created_at',
    )
    list_filter = ('payment_status', 'selected_session_day', 'current_status', 'age_group')
    search_fields = ('registration_code', 'full_name', 'email', 'mobile', 'razorpay_order_id', 'razorpay_payment_id')
    readonly_fields = ('id', 'registration_code', 'created_at', 'created_at_iso')
    ordering = ('-created_at',)

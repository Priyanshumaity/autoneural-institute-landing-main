from django.contrib import admin
from apps.payments.models import PaymentTransaction, WebhookEvent


@admin.register(PaymentTransaction)
class PaymentTransactionAdmin(admin.ModelAdmin):
    list_display = ('razorpay_order_id', 'razorpay_payment_id', 'registration', 'amount_paise', 'status', 'signature_verified', 'created_at')
    list_filter = ('status', 'gateway_mode', 'signature_verified')
    search_fields = ('razorpay_order_id', 'razorpay_payment_id', 'razorpay_refund_id', 'registration__email', 'registration__registration_code')
    ordering = ('-created_at',)


@admin.register(WebhookEvent)
class WebhookEventAdmin(admin.ModelAdmin):
    list_display = ('event_key', 'event_name', 'razorpay_order_id', 'processed_at')
    list_filter = ('event_name',)
    search_fields = ('event_key', 'razorpay_order_id', 'razorpay_payment_id')
    ordering = ('-processed_at',)

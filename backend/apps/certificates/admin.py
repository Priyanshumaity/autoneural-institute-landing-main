from django.contrib import admin
from apps.certificates.models import Certificate


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ('credential_code', 'holder_name', 'course_title', 'revoked', 'issued_at')
    list_filter = ('revoked',)
    search_fields = ('credential_code', 'holder_name')

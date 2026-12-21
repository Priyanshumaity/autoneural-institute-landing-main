from django.db import models
from apps.admissions.models import AdmissionRegistration


class Certificate(models.Model):
    registration = models.OneToOneField(
        AdmissionRegistration,
        on_delete=models.CASCADE,
        related_name='certificate',
    )
    credential_code = models.CharField(max_length=48, unique=True, db_index=True)
    holder_name = models.CharField(max_length=120)
    course_title = models.CharField(max_length=180)
    issued_by = models.CharField(max_length=120, default='AutoNeural Institute of Technology')
    revoked = models.BooleanField(default=False)
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ait_certificates'

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'credentialCode': self.credential_code,
            'holderName': self.holder_name,
            'courseTitle': self.course_title,
            'issuedBy': self.issued_by,
            'revoked': self.revoked,
            'issuedAt': self.issued_at.isoformat(),
            'registrationCode': self.registration.registration_code,
        }

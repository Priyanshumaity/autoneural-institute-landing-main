from django.conf import settings
from django.db import models


class FacultyProfile(models.Model):
    id = models.CharField(primary_key=True, max_length=64)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='faculty_profile',
    )
    name = models.CharField(max_length=120)
    role_line = models.CharField(max_length=200)
    primary_org = models.CharField(max_length=120)
    headline = models.CharField(max_length=260)
    featured = models.BooleanField(default=False)
    featured_label = models.CharField(max_length=120)
    years_experience = models.CharField(max_length=80)
    image_url = models.CharField(max_length=300)
    linkedin_url = models.URLField(max_length=300)
    key_achievement = models.TextField()
    highlights = models.JSONField(default=list)
    bio_summary = models.TextField()
    short_card_summary = models.TextField()
    tags = models.JSONField(default=list)
    affiliations = models.JSONField(default=list)
    display_order = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = 'ait_faculty'
        ordering = ['display_order']

    def to_frontend_dict(self) -> dict:
        return {
            'id': self.id,
            'name': self.name,
            'roleLine': self.role_line,
            'primaryOrg': self.primary_org,
            'headline': self.headline,
            'featured': self.featured,
            'featuredLabel': self.featured_label,
            'yearsExperience': self.years_experience,
            'imageUrl': self.image_url,
            'linkedinUrl': self.linkedin_url,
            'keyAchievement': self.key_achievement,
            'highlights': self.highlights,
            'bioSummary': self.bio_summary,
            'shortCardSummary': self.short_card_summary,
            'tags': self.tags,
            'affiliations': self.affiliations,
            'displayOrder': self.display_order,
        }

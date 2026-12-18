import json
from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.accounts.models import AdminControlState, User
from apps.admissions.models import AdmissionRegistration
from apps.assessments.models import Assignment
from apps.courses.models import BonusResource, Course, LearningModule, WebinarConfig
from apps.faculty.models import FacultyProfile
from apps.lms.models import CourseEnrollment
from apps.notifications.models import EmailDispatchLog, SupportTicket
from apps.payments.models import PaymentTransaction


TRAINER_PORTRAITS = {
    'sayak': '/assets/aistudio/Screenshot_2026-12-09_at_16.19.05_5a65f999.png',
    'subhasish': '/assets/aistudio/Screenshot_2026-12-09_at_16.20.01_60e88f59.png',
    'amit': '/assets/aistudio/Screenshot_2026-12-09_at_16.19.25_e0e22f6a.png',
    'devrat': '/assets/aistudio/Screenshot_2026-12-09_at_16.19.43_c6199c2f.png',
    'priyabrata': '/assets/aistudio/Screenshot_2026-12-09_at_16.34.02_f39f2e83.png',
}

INITIAL_TRAINERS = [
    {
        'id': 'trainer-subhasish-halder',
        'name': 'Subhasish Halder',
        'role_line': 'Generative AI & Enterprise AI Leader · 15+ Years Experience · Ex-McKinsey',
        'primary_org': 'McKinsey & Company',
        'headline': 'Generative AI & Enterprise AI Leader · 15+ Years Cross-Industry Experience · Ex-McKinsey & Company · IIIT Bangalore Graduate',
        'featured': True,
        'featured_label': '15+ Yrs · Gen AI Expert',
        'years_experience': '15+ Years Experience',
        'image_url': TRAINER_PORTRAITS['subhasish'],
        'linkedin_url': 'https://www.linkedin.com/in/subhasish-halder-b72355219/',
        'key_achievement': '15+ years of cross-industry technology and Generative AI leadership — formerly associated with McKinsey & Company, architecting production LLM workflows, enterprise RAG systems, and AI transformation programs.',
        'highlights': [
            '15+ years of hands-on experience leading enterprise Generative AI, analytics & business transformation',
            'Formerly associated with McKinsey & Company, bridging executive strategy with practical AI execution',
            'IIIT Bangalore graduate specializing in LLM architectures, RAG pipelines & workflow automation',
        ],
        'bio_summary': 'A seasoned Generative AI & Enterprise AI leader with 15+ years of cross-industry experience and a McKinsey & Company background, translating complex AI models into measurable business workflows.',
        'short_card_summary': 'Generative AI & Enterprise AI Leader with 15+ years experience (Ex-McKinsey, IIIT Bangalore), turning LLMs into real workplace outcomes.',
        'tags': ['15+ Yrs Exp', 'Gen AI Leader', 'Enterprise AI'],
        'affiliations': [
            {'name': 'McKinsey & Company', 'shortMark': 'McKinsey', 'relationship': 'Former', 'roleDetail': 'Former Associate · Strategy & AI'},
            {'name': 'IIIT Bangalore', 'shortMark': 'IIIT-B', 'relationship': 'Alumnus', 'roleDetail': 'Graduate'},
        ],
        'display_order': 1,
    },
    {
        'id': 'trainer-amit-kumar-das',
        'name': 'Amit Kumar Das',
        'role_line': 'Engineering Manager @ FYND · Founder @ Ratl.ai · Ex-Microsoft & Jio',
        'primary_org': 'Microsoft',
        'headline': 'Engineering Manager at FYND · Founder / Co-founder of Ratl.ai · Ex-Microsoft, Jio, SAS & Infosys · B.Tech & Master’s, KIIT',
        'featured': True,
        'featured_label': 'Industry Architect & Founder',
        'years_experience': '3,500+ Stores · JioMart OS',
        'image_url': TRAINER_PORTRAITS['amit'],
        'linkedin_url': 'https://www.linkedin.com/in/amitkiit1994/',
        'key_achievement': 'Started JioMart OS alone — today the entire JioMart quick-commerce fleet runs on it, supporting 3,500+ stores across India.',
        'highlights': [
            'Started JioMart OS solo — now powering 3,500+ JioMart quick-commerce stores nationwide',
            'Engineering Manager at FYND & Founder / Co-founder of Ratl.ai',
            'Former Software Engineer at Microsoft, Jio, SAS, and Infosys',
            'Bachelor’s & Master’s degree graduate from KIIT University',
        ],
        'bio_summary': 'Engineering Manager at FYND, Founder / Co-founder of Ratl.ai, and former Software Engineer at Microsoft, Jio, SAS, and Infosys. Sole architect who started JioMart OS powering 3,500+ stores.',
        'short_card_summary': 'Started JioMart OS solo (3,500+ stores). Ex-Microsoft, Jio, SAS & Infosys; Engineering Manager at FYND & Founder of Ratl.ai.',
        'tags': ['AI Systems', 'Microsoft / Jio', 'JioMart OS'],
        'affiliations': [
            {'name': 'Microsoft', 'shortMark': 'Microsoft', 'relationship': 'Former', 'roleDetail': 'Software Engineer'},
            {'name': 'Jio', 'shortMark': 'Jio', 'relationship': 'Former', 'roleDetail': 'Started JioMart OS (3,500+ Stores)'},
            {'name': 'FYND', 'shortMark': 'FYND', 'relationship': 'Current', 'roleDetail': 'Engineering Manager'},
            {'name': 'Ratl.ai', 'shortMark': 'Ratl.ai', 'relationship': 'Founder', 'roleDetail': 'Founder / Co-founder'},
            {'name': 'SAS', 'shortMark': 'SAS', 'relationship': 'Former', 'roleDetail': 'Software Engineer'},
            {'name': 'Infosys', 'shortMark': 'Infosys', 'relationship': 'Former', 'roleDetail': 'Software Engineer'},
            {'name': 'KIIT University', 'shortMark': 'KIIT', 'relationship': 'Alumnus', 'roleDetail': 'B.Tech & Master’s'},
        ],
        'display_order': 2,
    },
    {
        'id': 'trainer-priyabrata-saha',
        'name': 'Priyabrata Saha',
        'role_line': 'System Design Specialist III · Ex-Deloitte USI & TCS',
        'primary_org': 'Deloitte USI',
        'headline': 'System Design Specialist III · Ex-Deloitte USI · Ex-TCS · MBA – IMI New Delhi · Engineer – WBUT Kolkata',
        'featured': False,
        'featured_label': 'Enterprise Systems Architect',
        'years_experience': 'Ex-Deloitte USI · TCS',
        'image_url': TRAINER_PORTRAITS['priyabrata'],
        'linkedin_url': 'https://www.linkedin.com/in/priyabratasaha99/',
        'key_achievement': 'System Design Specialist III with deep enterprise architecture and distributed system delivery background across Deloitte USI and TCS.',
        'highlights': [
            'System Design Specialist III architecting scalable enterprise and cloud-native platforms',
            'Former enterprise technology professional at Deloitte USI and TCS',
            'MBA from IMI New Delhi + Engineering from WBUT Kolkata',
        ],
        'bio_summary': 'Combines System Design Specialist III expertise with enterprise delivery from Deloitte USI & TCS, MBA (IMI New Delhi) & Engineering (WBUT).',
        'short_card_summary': 'System Design Specialist III, Ex-Deloitte USI & TCS, MBA IMI New Delhi — architecting scalable enterprise systems.',
        'tags': ['System Design', 'Enterprise', 'IMI Delhi'],
        'affiliations': [
            {'name': 'Deloitte USI', 'shortMark': 'Deloitte USI', 'relationship': 'Former', 'roleDetail': 'Enterprise Technology'},
            {'name': 'Tata Consultancy Services', 'shortMark': 'TCS', 'relationship': 'Former', 'roleDetail': 'Software Engineering'},
            {'name': 'IMI New Delhi', 'shortMark': 'IMI Delhi', 'relationship': 'Alumnus', 'roleDetail': 'MBA'},
            {'name': 'WBUT Kolkata', 'shortMark': 'WBUT', 'relationship': 'Alumnus', 'roleDetail': 'Engineering'},
        ],
        'display_order': 3,
    },
    {
        'id': 'trainer-devrat-dubey',
        'name': 'Devrat Dubey',
        'role_line': 'Senior Software Engineer @ Solytics Partners · VIT Vellore',
        'primary_org': 'Solytics Partners',
        'headline': 'Senior Software Engineer at Solytics Partners · VIT Vellore Graduate · 5 Years Experience',
        'featured': False,
        'featured_label': 'Senior Software Engineer',
        'years_experience': '5 Years Experience',
        'image_url': TRAINER_PORTRAITS['devrat'],
        'linkedin_url': 'https://www.linkedin.com/in/devbrat-dubey-b055a021b/',
        'key_achievement': '5 years of hands-on software engineering experience building analytics platforms and AI integrations at Solytics Partners.',
        'highlights': [
            'Currently Senior Software Engineer at Solytics Partners',
            '5 years of professional full-stack engineering and production delivery',
            'Graduated from VIT Vellore',
        ],
        'bio_summary': 'VIT Vellore graduate with 5 years of production software engineering at Solytics Partners, guiding learners step by step through AI APIs and agents.',
        'short_card_summary': 'Senior Software Engineer at Solytics Partners & VIT Vellore graduate with 5 years shipping production APIs & AI workflows.',
        'tags': ['Software Eng', 'AI APIs', 'VIT Vellore'],
        'affiliations': [
            {'name': 'Solytics Partners', 'shortMark': 'Solytics', 'relationship': 'Current', 'roleDetail': 'Senior Software Engineer'},
            {'name': 'VIT Vellore', 'shortMark': 'VIT Vellore', 'relationship': 'Alumnus', 'roleDetail': 'Graduate'},
        ],
        'display_order': 4,
    },
    {
        'id': 'trainer-sayak-moulic',
        'name': 'Sayak Moulic',
        'role_line': 'Student @ IIT Kharagpur · AI Automations & Web Builder',
        'primary_org': 'IIT Kharagpur',
        'headline': 'Currently Studying at IIT Kharagpur · Web Development, SEO & AI Automations Practitioner',
        'featured': False,
        'featured_label': 'IIT Kharagpur · AI Automations',
        'years_experience': 'IIT Kharagpur',
        'image_url': TRAINER_PORTRAITS['sayak'],
        'linkedin_url': 'https://www.linkedin.com/in/sayak-moulic-seo-web-dev-ai-automations/',
        'key_achievement': 'Currently studying at IIT Kharagpur with hands-on focus across AI automations, web development, and digital growth systems.',
        'highlights': [
            'Currently pursuing studies at IIT Kharagpur',
            'Hands-on builder across AI automations, web development, and SEO workflows',
            'Makes first-time AI agent building easy and actionable for students and freelancers',
        ],
        'bio_summary': 'Currently studying at IIT Kharagpur with an applied background in AI automations, web development, and SEO systems.',
        'short_card_summary': 'IIT Kharagpur builder specializing in practical AI automations, web workflows & growth systems for beginners.',
        'tags': ['AI Automations', 'Web & SEO', 'IIT KGP'],
        'affiliations': [
            {'name': 'IIT Kharagpur', 'shortMark': 'IIT KGP', 'relationship': 'Student', 'roleDetail': 'Currently Studying'},
        ],
        'display_order': 5,
    },
]

INITIAL_BONUSES = [
    {
        'id': 'bonus-certificate',
        'code': 'PERK 01',
        'title': 'AutoNeural Institute of Technology Certificate',
        'subtitle': 'Official participation & completion certificate',
        'description': 'Receive an official AutoNeural Institute of Technology completion certificate after attending your live session.',
        'deliverables': [
            'Verifiable AutoNeural Institute of Technology completion certificate',
            'Ready to showcase on LinkedIn and resumes',
        ],
        'format_label': 'Digital PDF Certificate',
        'included_label': 'Included Free',
        'footnote': 'Issued by AutoNeural Institute of Technology upon meeting session attendance requirements.',
        'display_order': 1,
    },
    {
        'id': 'bonus-automation-ideas',
        'code': 'PERK 02',
        'title': '25 Ready-to-Use AI Automation Ideas',
        'subtitle': 'Practical blueprints across business and productivity',
        'description': 'A structured playbook of 25 actionable AI automation ideas mapped by trigger, AI step, and expected output.',
        'deliverables': [
            'Business operations & daily workflow automation blueprints',
            'Marketing, sales follow-up & lead generation flows',
        ],
        'format_label': 'Structured Playbook & Sheet',
        'included_label': 'Included Free',
        'footnote': '',
        'display_order': 2,
    },
    {
        'id': 'bonus-toolkit-roadmap',
        'code': 'PERK 03',
        'title': 'AI Toolkit + Structured Career Roadmap',
        'subtitle': 'Curated tools, tested prompts, and skill progression',
        'description': 'Cut through daily tool fatigue with a curated directory of practical AI tools, reusable prompts, and a clear learning roadmap.',
        'deliverables': [
            'Curated AI tool directory organized by real-world use case',
            'Beginner-to-advanced skill progression & career paths',
        ],
        'format_label': 'Resource Directory + PDF',
        'included_label': 'Included Free',
        'footnote': '',
        'display_order': 3,
    },
    {
        'id': 'bonus-project-templates',
        'code': 'PERK 04',
        'title': 'Practical Project Templates',
        'subtitle': 'Downloadable blueprints for real AI projects',
        'description': 'Ready-to-customize project templates, visual workflow diagrams, and documentation checklists for hands-on practice.',
        'deliverables': [
            'AI project blueprints and workflow architecture diagrams',
            'Portfolio documentation templates',
        ],
        'format_label': 'Template Bundle',
        'included_label': 'Included Free',
        'footnote': '',
        'display_order': 4,
    },
    {
        'id': 'bonus-project-feedback',
        'code': 'PERK 05',
        'title': 'Guided Project Feedback',
        'subtitle': 'Structured review on your practical build',
        'description': 'Submit the AI Agent exercise you build using our templates to receive structured, rubric-based cohort feedback.',
        'deliverables': [
            'Clear submission checklist and rubric shared inside Student LMS Portal',
            'Written actionable feedback within the cohort review window',
        ],
        'format_label': 'Cohort Exercise Review',
        'included_label': 'Included Free',
        'footnote': 'Covers one submitted practice project per verified participant within the cohort review window.',
        'display_order': 5,
    },
]

INITIAL_MODULES = [
    {
        'number': '01',
        'title': 'AI Foundations & Personal Productivity',
        'summary': 'Understand modern AI, LLMs, tokens, hallucinations, and human verification across ChatGPT, Claude, Gemini, Perplexity & NotebookLM.',
        'outcomes': [
            'Explain what AI can and cannot do and map high-value tasks for study or work',
            'Draft structured emails, proposals, reports & meeting action lists accurately',
            'Build repeatable weekly planners and simple Standard Operating Procedures (SOPs)',
        ],
        'tools_covered': ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM'],
        'display_order': 1,
    },
    {
        'number': '02',
        'title': 'Prompt Engineering & Custom Assistants',
        'summary': 'Turn weak ad-hoc prompts into structured prompt templates, JSON/table extraction pipelines, and specialised role assistants.',
        'outcomes': [
            'Master role, objective, context, input, constraints, and acceptance criteria',
            'Extract messy enquiries into structured tables, schemas, and spreadsheets',
            'Configure Custom GPTs, Claude Projects/Skills, and Gemini Gems with guardrails',
        ],
        'tools_covered': ['Custom GPTs', 'Claude Projects', 'Gemini Gems', 'Sheets'],
        'display_order': 2,
    },
    {
        'number': '03',
        'title': 'AI Visual, Presentation & Video Production',
        'summary': 'Produce brand-consistent images, pitch decks, voice-led explainers, and short-form content operations pipelines.',
        'outcomes': [
            'Generate on-brand visuals, mini brand kits, and social creatives responsibly',
            'Build 5–7 slide executive presentations and one-page decision summaries',
            'Storyboard short videos, clone/clean narration audio, and ship content calendars',
        ],
        'tools_covered': ['Canva', 'ChatGPT Images', 'Runway', 'ElevenLabs', 'CapCut'],
        'display_order': 3,
    },
    {
        'number': '04',
        'title': 'Data Analysis, n8n Automation & APIs',
        'summary': 'Clean business datasets and connect forms, spreadsheets, Gmail, webhooks, and REST APIs inside live n8n workflows.',
        'outcomes': [
            'Build triggers, conditions, branches, retries, and error logs in n8n',
            'Understand HTTP methods, JSON mapping, webhooks, API keys, and OAuth',
            'Connect Google Forms, Google Sheets, and Gmail with transparent test logging',
        ],
        'tools_covered': ['n8n', 'Google Sheets', 'Excel', 'Webhooks & APIs', 'Postman'],
        'display_order': 4,
    },
]


class Command(BaseCommand):
    help = 'Seed initial AutoNeural Institute of Technology records and import legacy store if present.'

    def handle(self, *args, **options):
        AdminControlState.objects.get_or_create(singleton_key='master')

        config, _ = WebinarConfig.objects.get_or_create(
            singleton_key='active',
            defaults={
                'title': 'AI Productivity, Development & Business Automation — Launch Webinar',
                'checkout_title': 'AI PRODUCTIVITY, DEVELOPMENT & BUSINESS AUTOMATION · LAUNCH WEBINAR',
                'original_price_inr': 5000,
                'offer_price_inr': 9,
                'gst_label': '+ GST',
                'gst_note': 'One-time promotional registration fee. No hidden charges or recurring billing.',
                'schedule_days': 'Saturday or Sunday (Pick 1 Day)',
                'saturday_date': 'Sat, 19 Dec 2026',
                'sunday_date': 'Sun, 20 Dec 2026',
                'schedule_time': '3:00 PM IST',
                'duration_label': '2 hrs',
                'meeting_platform': 'Zoom',
                'live_join_url': 'https://zoom.us/j/autoneural-ai-cohort',
                'whatsapp_community_url': 'https://chat.whatsapp.com/autoneural-ai-cohort',
                'show_joining_link': False,
                'next_session_date': 'Sun, 20 Dec 2026',
                'countdown_deadline_iso': '2026-12-19T09:30:00.000Z',
                'offer_status': 'active',
                'expired_message': 'The promotional ₹9 registration window for this cohort has closed. Please check back for the next scheduled session.',
            },
        )

        course, _ = Course.objects.get_or_create(
            slug='ai-productivity-automation-masterclass',
            defaults={
                'title': config.title,
                'description': 'Live weekend cohort covering practical AI workflows, n8n automations, CRM qualification, and AI Agent builds.',
                'price_inr': config.offer_price_inr,
                'duration_label': config.duration_label,
                'is_active': True,
            },
        )

        for mod in INITIAL_MODULES:
            LearningModule.objects.update_or_create(
                course=course,
                number=mod['number'],
                defaults=mod,
            )

        for bonus in INITIAL_BONUSES:
            BonusResource.objects.update_or_create(
                id=bonus['id'],
                defaults=bonus,
            )

        for trainer in INITIAL_TRAINERS:
            FacultyProfile.objects.update_or_create(
                id=trainer['id'],
                defaults=trainer,
            )

        if not Assignment.objects.filter(course=course).exists():
            Assignment.objects.create(
                course=course,
                title='Practical AI Agent & n8n CRM Lead Router Build',
                instructions='Build a 3-step AI lead intake workflow using structured prompting + webhook/n8n JSON mapping and share your architecture notes.',
                max_score=100,
                due_label='Submit within 48 hrs of Live Cohort',
            )

        # Optional one-time import of existing .data/autoneural-store.json if present
        legacy_file = Path(settings.PROJECT_ROOT) / '.data' / 'autoneural-store.json'
        if legacy_file.exists():
            try:
                raw = json.loads(legacy_file.read_text(encoding='utf-8'))
                if isinstance(raw, dict):
                    if isinstance(raw.get('adminPasscodeHash'), str) and raw['adminPasscodeHash']:
                        state = AdminControlState.objects.get(singleton_key='master')
                        if not state.passcode_hash:
                            state.passcode_hash = raw['adminPasscodeHash']
                            state.save(update_fields=['passcode_hash'])

                    for reg_data in raw.get('registrations', []):
                        rid = reg_data.get('id')
                        if not rid or AdmissionRegistration.objects.filter(id=rid).exists():
                            continue
                        reg = AdmissionRegistration.objects.create(
                            id=rid,
                            registration_code=reg_data.get('registrationCode', rid),
                            full_name=reg_data.get('fullName', 'Student'),
                            email=(reg_data.get('email') or '').lower(),
                            mobile=reg_data.get('mobile', ''),
                            age_group=reg_data.get('ageGroup', '21-25'),
                            current_status=reg_data.get('currentStatus', 'Student'),
                            selected_session_day=reg_data.get('selectedSessionDay', 'Sunday'),
                            background=reg_data.get('background', ''),
                            portal_password_hash=reg_data.get('portalPasswordHash', ''),
                            consent_accepted=bool(reg_data.get('consentAccepted', True)),
                            amount_inr=int(reg_data.get('amountInr', 9)),
                            payment_status=reg_data.get('paymentStatus', 'pending'),
                            razorpay_order_id=reg_data.get('razorpayOrderId', ''),
                            razorpay_payment_id=reg_data.get('razorpayPaymentId') or '',
                            failure_reason=reg_data.get('failureReason') or '',
                            confirmed_at_iso=reg_data.get('confirmedAtIso') or '',
                            created_at_iso=reg_data.get('createdAtIso') or timezone.now().isoformat(),
                            checklist_completed_ids=reg_data.get('checklistCompletedIds', []),
                            rescheduled_count=int(reg_data.get('rescheduledCount', 0)),
                        )
                        if reg.payment_status == 'confirmed':
                            CourseEnrollment.objects.get_or_create(
                                registration=reg,
                                defaults={'course': course, 'status': CourseEnrollment.STATUS_ACTIVE, 'activated_at': timezone.now()},
                            )
                            PaymentTransaction.objects.get_or_create(
                                registration=reg,
                                razorpay_order_id=reg.razorpay_order_id,
                                defaults={
                                    'razorpay_payment_id': reg.razorpay_payment_id,
                                    'amount_paise': reg.amount_inr * 100,
                                    'status': PaymentTransaction.STATUS_CAPTURED,
                                    'signature_verified': True,
                                    'notes': 'Imported from legacy store',
                                },
                            )
            except Exception as exc:
                self.stderr.write(f'Legacy import warning: {exc}')

        self.stdout.write(self.style.SUCCESS('Seeded AIT Django backend successfully.'))

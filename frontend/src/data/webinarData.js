// Official AutoNeural Institute of Technology brand lockups (exact AN monogram + AUTONEURAL wordmark)
export const BRAND_LOGO_URL = '/images/autoneural-logo-light.png';
export const BRAND_LOGO_DARK_URL = '/images/autoneural-logo-dark.png';

export const TRAINER_PORTRAITS = {
  sayak: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.05_5a65f999.png',
  subhasish: '/assets/aistudio/Screenshot_2026-12-09_at_16.20.01_60e88f59.png',
  amit: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.25_e0e22f6a.png',
  devrat: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.43_c6199c2f.png',
  priyabrata: '/assets/aistudio/Screenshot_2026-12-09_at_16.34.02_f39f2e83.png',
};

export const HERO_EDITORIAL_IMAGE_URL = '/images/hero_ai_studio_editorial.jpg';
export const LMS_PREVIEW_IMAGE_URL = '/images/lms_workshop_preview.jpg';
export const COURSE_OVERVIEW_HUMAN_IMAGE_URL = '/images/course_overview_human.jpg';
export const CLIENT_SPRINT_IMAGE_URL = '/images/client_sprint_human_team.jpg';

export const COHORT_HUMAN_AVATARS = [
  {
    id: 'avatar-student',
    name: 'Priya Sharma · B.Tech Graduate',
    role: 'Students & Fresh Graduates',
    imageUrl: '/images/avatar_student_priya.jpg',
  },
  {
    id: 'avatar-founder',
    name: 'Rohan Mehta · Startup Founder',
    role: 'Founders & Business Teams',
    imageUrl: '/images/avatar_founder_rohan.jpg',
  },
  {
    id: 'avatar-analyst',
    name: 'Ananya Kulkarni · Operations Analyst',
    role: 'Employees & Professionals',
    imageUrl: '/images/avatar_analyst_ananya.jpg',
  },
  {
    id: 'avatar-developer',
    name: 'Kabir Verma · Freelance AI Builder',
    role: 'Freelancers & Consultants',
    imageUrl: '/images/avatar_developer_kabir.jpg',
  },
];

export const DEFAULT_WEBINAR_CONFIG = {
  title: 'AI Productivity, Development & Business Automation — Launch Webinar',
  checkoutTitle: 'AI PRODUCTIVITY, DEVELOPMENT & BUSINESS AUTOMATION · LAUNCH WEBINAR',
  originalPriceInr: 5000,
  offerPriceInr: 9,
  gstLabel: '+ GST',
  gstNote: 'One-time promotional registration fee. No hidden charges or recurring billing.',
  scheduleDays: 'Saturday or Sunday (Pick 1 Day)',
  saturdayDate: 'Sat, 19 Dec 2026',
  sundayDate: 'Sun, 20 Dec 2026',
  scheduleTime: '3:00 PM IST',
  durationLabel: '2 hrs',
  meetingPlatform: 'Zoom',
  liveJoinUrl: 'https://zoom.us/j/autoneural-ai-cohort',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/autoneural-ai-cohort',
  showJoiningLink: false,
  nextSessionDate: 'Sun, 20 Dec 2026',
  countdownDeadlineIso: '2026-12-19T09:30:00.000Z',
  offerStatus: 'active',
  expiredMessage:
    'The promotional ₹9 registration window for this cohort has closed. Please check back for the next scheduled session.',
};

export const INITIAL_TRAINERS = [
  {
    id: 'trainer-subhasish-halder',
    name: 'Subhasish Halder',
    roleLine: 'Generative AI & Enterprise AI Leader · 15+ Years Experience · Ex-McKinsey',
    primaryOrg: 'McKinsey & Company',
    headline:
      'Generative AI & Enterprise AI Leader · 15+ Years Cross-Industry Experience · Ex-McKinsey & Company · IIIT Bangalore Graduate',
    featured: true,
    featuredLabel: '15+ Yrs · Gen AI Expert',
    yearsExperience: '15+ Years Experience',
    imageUrl: TRAINER_PORTRAITS.subhasish,
    linkedinUrl: 'https://www.linkedin.com/in/subhasish-halder-b72355219/',
    keyAchievement:
      '15+ years of cross-industry technology and Generative AI leadership — formerly associated with McKinsey & Company, architecting production LLM workflows, enterprise RAG systems, and AI transformation programs.',
    highlights: [
      '15+ years of hands-on experience leading enterprise Generative AI, analytics & business transformation',
      'Formerly associated with McKinsey & Company, bridging executive strategy with practical AI execution',
      'IIIT Bangalore graduate specializing in LLM architectures, RAG pipelines & workflow automation',
    ],
    bioSummary:
      'A seasoned Generative AI & Enterprise AI leader with 15+ years of cross-industry experience and a McKinsey & Company background, translating complex AI models into measurable business workflows.',
    shortCardSummary:
      'Generative AI & Enterprise AI Leader with 15+ years experience (Ex-McKinsey, IIIT Bangalore), turning LLMs into real workplace outcomes.',
    tags: ['15+ Yrs Exp', 'Gen AI Leader', 'Enterprise AI'],
    affiliations: [
      { name: 'McKinsey & Company', shortMark: 'McKinsey', relationship: 'Former', roleDetail: 'Former Associate · Strategy & AI' },
      { name: 'IIIT Bangalore', shortMark: 'IIIT-B', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 1,
  },
  {
    id: 'trainer-amit-kumar-das',
    name: 'Amit Kumar Das',
    roleLine: 'Engineering Manager @ FYND · Founder @ Ratl.ai · Ex-Microsoft & Jio',
    primaryOrg: 'Microsoft',
    headline:
      'Engineering Manager at FYND · Founder / Co-founder of Ratl.ai · Ex-Microsoft, Jio, SAS & Infosys · B.Tech & Master’s, KIIT',
    featured: true,
    featuredLabel: 'Industry Architect & Founder',
    yearsExperience: '3,500+ Stores · JioMart OS',
    imageUrl: TRAINER_PORTRAITS.amit,
    linkedinUrl: 'https://www.linkedin.com/in/amitkiit1994/',
    keyAchievement:
      'Started JioMart OS alone — today the entire JioMart quick-commerce fleet runs on it, supporting 3,500+ stores across India.',
    highlights: [
      'Started JioMart OS solo — now powering 3,500+ JioMart quick-commerce stores nationwide',
      'Engineering Manager at FYND & Founder / Co-founder of Ratl.ai',
      'Former Software Engineer at Microsoft, Jio, SAS, and Infosys',
      'Bachelor’s & Master’s degree graduate from KIIT University',
    ],
    bioSummary:
      'Engineering Manager at FYND, Founder / Co-founder of Ratl.ai, and former Software Engineer at Microsoft, Jio, SAS, and Infosys. Sole architect who started JioMart OS powering 3,500+ stores.',
    shortCardSummary:
      'Started JioMart OS solo (3,500+ stores). Ex-Microsoft, Jio, SAS & Infosys; Engineering Manager at FYND & Founder of Ratl.ai.',
    tags: ['AI Systems', 'Microsoft / Jio', 'JioMart OS'],
    affiliations: [
      { name: 'Microsoft', shortMark: 'Microsoft', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Jio', shortMark: 'Jio', relationship: 'Former', roleDetail: 'Started JioMart OS (3,500+ Stores)' },
      { name: 'FYND', shortMark: 'FYND', relationship: 'Current', roleDetail: 'Engineering Manager' },
      { name: 'Ratl.ai', shortMark: 'Ratl.ai', relationship: 'Founder', roleDetail: 'Founder / Co-founder' },
      { name: 'SAS', shortMark: 'SAS', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Infosys', shortMark: 'Infosys', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'KIIT University', shortMark: 'KIIT', relationship: 'Alumnus', roleDetail: 'B.Tech & Master’s' },
    ],
    displayOrder: 2,
  },
  {
    id: 'trainer-priyabrata-saha',
    name: 'Priyabrata Saha',
    roleLine: 'System Design Specialist III · Ex-Deloitte USI & TCS',
    primaryOrg: 'Deloitte USI',
    headline:
      'System Design Specialist III · Ex-Deloitte USI · Ex-TCS · MBA – IMI New Delhi · Engineer – WBUT Kolkata',
    featured: false,
    featuredLabel: 'Enterprise Systems Architect',
    yearsExperience: 'Ex-Deloitte USI · TCS',
    imageUrl: TRAINER_PORTRAITS.priyabrata,
    linkedinUrl: 'https://www.linkedin.com/in/priyabratasaha99/',
    keyAchievement:
      'System Design Specialist III with deep enterprise architecture and distributed system delivery background across Deloitte USI and TCS.',
    highlights: [
      'System Design Specialist III architecting scalable enterprise and cloud-native platforms',
      'Former enterprise technology professional at Deloitte USI and TCS',
      'MBA from IMI New Delhi + Engineering from WBUT Kolkata',
    ],
    bioSummary:
      'Combines System Design Specialist III expertise with enterprise delivery from Deloitte USI & TCS, MBA (IMI New Delhi) & Engineering (WBUT).',
    shortCardSummary:
      'System Design Specialist III, Ex-Deloitte USI & TCS, MBA IMI New Delhi — architecting scalable enterprise systems.',
    tags: ['System Design', 'Enterprise', 'IMI Delhi'],
    affiliations: [
      { name: 'Deloitte USI', shortMark: 'Deloitte USI', relationship: 'Former', roleDetail: 'Enterprise Technology' },
      { name: 'Tata Consultancy Services', shortMark: 'TCS', relationship: 'Former', roleDetail: 'Software Engineering' },
      { name: 'IMI New Delhi', shortMark: 'IMI Delhi', relationship: 'Alumnus', roleDetail: 'MBA' },
      { name: 'WBUT Kolkata', shortMark: 'WBUT', relationship: 'Alumnus', roleDetail: 'Engineering' },
    ],
    displayOrder: 3,
  },
  {
    id: 'trainer-devrat-dubey',
    name: 'Devrat Dubey',
    roleLine: 'Senior Software Engineer @ Solytics Partners · VIT Vellore',
    primaryOrg: 'Solytics Partners',
    headline: 'Senior Software Engineer at Solytics Partners · VIT Vellore Graduate · 5 Years Experience',
    featured: false,
    featuredLabel: 'Senior Software Engineer',
    yearsExperience: '5 Years Experience',
    imageUrl: TRAINER_PORTRAITS.devrat,
    linkedinUrl: 'https://www.linkedin.com/in/devbrat-dubey-b055a021b/',
    keyAchievement:
      '5 years of hands-on software engineering experience building analytics platforms and AI integrations at Solytics Partners.',
    highlights: [
      'Currently Senior Software Engineer at Solytics Partners',
      '5 years of professional full-stack engineering and production delivery',
      'Graduated from VIT Vellore',
    ],
    bioSummary:
      'VIT Vellore graduate with 5 years of production software engineering at Solytics Partners, guiding learners step by step through AI APIs and agents.',
    shortCardSummary:
      'Senior Software Engineer at Solytics Partners & VIT Vellore graduate with 5 years shipping production APIs & AI workflows.',
    tags: ['Software Eng', 'AI APIs', 'VIT Vellore'],
    affiliations: [
      { name: 'Solytics Partners', shortMark: 'Solytics', relationship: 'Current', roleDetail: 'Senior Software Engineer' },
      { name: 'VIT Vellore', shortMark: 'VIT Vellore', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 4,
  },
  {
    id: 'trainer-sayak-moulic',
    name: 'Sayak Moulic',
    roleLine: 'Student @ IIT Kharagpur · AI Automations & Web Builder',
    primaryOrg: 'IIT Kharagpur',
    headline: 'Currently Studying at IIT Kharagpur · Web Development, SEO & AI Automations Practitioner',
    featured: false,
    featuredLabel: 'IIT Kharagpur · AI Automations',
    yearsExperience: 'IIT Kharagpur',
    imageUrl: TRAINER_PORTRAITS.sayak,
    linkedinUrl: 'https://www.linkedin.com/in/sayak-moulic-seo-web-dev-ai-automations/',
    keyAchievement:
      'Currently studying at IIT Kharagpur with hands-on focus across AI automations, web development, and digital growth systems.',
    highlights: [
      'Currently pursuing studies at IIT Kharagpur',
      'Hands-on builder across AI automations, web development, and SEO workflows',
      'Makes first-time AI agent building easy and actionable for students and freelancers',
    ],
    bioSummary:
      'Currently studying at IIT Kharagpur with an applied background in AI automations, web development, and SEO systems.',
    shortCardSummary:
      'IIT Kharagpur builder specializing in practical AI automations, web workflows & growth systems for beginners.',
    tags: ['AI Automations', 'Web & SEO', 'IIT KGP'],
    affiliations: [
      { name: 'IIT Kharagpur', shortMark: 'IIT KGP', relationship: 'Student', roleDetail: 'Currently Studying' },
    ],
    displayOrder: 5,
  },
];

export const LEARNING_MODULES = [
  {
    number: '01',
    title: 'AI Foundations & Personal Productivity',
    summary:
      'Understand modern AI, LLMs, tokens, hallucinations, and human verification across ChatGPT, Claude, Gemini, Perplexity & NotebookLM.',
    outcomes: [
      'Explain what AI can and cannot do and map high-value tasks for study or work',
      'Draft structured emails, proposals, reports & meeting action lists accurately',
      'Build repeatable weekly planners and simple Standard Operating Procedures (SOPs)',
    ],
    toolsCovered: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM'],
  },
  {
    number: '02',
    title: 'Prompt Engineering & Custom Assistants',
    summary:
      'Turn weak ad-hoc prompts into structured prompt templates, JSON/table extraction pipelines, and specialised role assistants.',
    outcomes: [
      'Master role, objective, context, input, constraints, and acceptance criteria',
      'Extract messy enquiries into structured tables, schemas, and spreadsheets',
      'Configure Custom GPTs, Claude Projects/Skills, and Gemini Gems with guardrails',
    ],
    toolsCovered: ['Custom GPTs', 'Claude Projects', 'Gemini Gems', 'Sheets'],
  },
  {
    number: '03',
    title: 'AI Visual, Presentation & Video Production',
    summary:
      'Produce brand-consistent images, pitch decks, voice-led explainers, and short-form content operations pipelines.',
    outcomes: [
      'Generate on-brand visuals, mini brand kits, and social creatives responsibly',
      'Build 5–7 slide executive presentations and one-page decision summaries',
      'Storyboard short videos, clone/clean narration audio, and ship content calendars',
    ],
    toolsCovered: ['Canva', 'ChatGPT Images', 'Runway', 'ElevenLabs', 'CapCut'],
  },
  {
    number: '04',
    title: 'Data Analysis, n8n Automation & APIs',
    summary:
      'Clean business datasets and connect forms, spreadsheets, Gmail, webhooks, and REST APIs inside live n8n workflows.',
    outcomes: [
      'Build triggers, conditions, branches, retries, and error logs in n8n',
      'Understand HTTP methods, JSON mapping, webhooks, API keys, and OAuth',
      'Connect Google Forms, Google Sheets, and Gmail with transparent test logging',
    ],
    toolsCovered: ['n8n', 'Google Sheets', 'Excel', 'Webhooks & APIs', 'Postman'],
  },
];

export const INITIAL_BONUSES = [
  {
    id: 'bonus-certificate',
    code: 'PERK 01',
    title: 'AutoNeural Institute of Technology Certificate',
    subtitle: 'Official participation & completion certificate',
    description:
      'Receive an official AutoNeural Institute of Technology completion certificate after attending your live session.',
    deliverables: [
      'Verifiable AutoNeural Institute of Technology completion certificate',
      'Ready to showcase on LinkedIn and resumes',
    ],
    formatLabel: 'Digital PDF Certificate',
    includedLabel: 'Included Free',
    footnote: 'Issued by AutoNeural Institute of Technology upon meeting session attendance requirements.',
    displayOrder: 1,
  },
  {
    id: 'bonus-automation-ideas',
    code: 'PERK 02',
    title: '25 Ready-to-Use AI Automation Ideas',
    subtitle: 'Practical blueprints across business and productivity',
    description:
      'A structured playbook of 25 actionable AI automation ideas mapped by trigger, AI step, and expected output.',
    deliverables: [
      'Business operations & daily workflow automation blueprints',
      'Marketing, sales follow-up & lead generation flows',
    ],
    formatLabel: 'Structured Playbook & Sheet',
    includedLabel: 'Included Free',
    displayOrder: 2,
  },
  {
    id: 'bonus-toolkit-roadmap',
    code: 'PERK 03',
    title: 'AI Toolkit + Structured Career Roadmap',
    subtitle: 'Curated tools, tested prompts, and skill progression',
    description:
      'Cut through daily tool fatigue with a curated directory of practical AI tools, reusable prompts, and a clear learning roadmap.',
    deliverables: [
      'Curated AI tool directory organized by real-world use case',
      'Beginner-to-advanced skill progression & career paths',
    ],
    formatLabel: 'Resource Directory + PDF',
    includedLabel: 'Included Free',
    displayOrder: 3,
  },
  {
    id: 'bonus-project-templates',
    code: 'PERK 04',
    title: 'Practical Project Templates',
    subtitle: 'Downloadable blueprints for real AI projects',
    description:
      'Ready-to-customize project templates, visual workflow diagrams, and documentation checklists for hands-on practice.',
    deliverables: [
      'AI project blueprints and workflow architecture diagrams',
      'Portfolio documentation templates',
    ],
    formatLabel: 'Template Bundle',
    includedLabel: 'Included Free',
    displayOrder: 4,
  },
  {
    id: 'bonus-project-feedback',
    code: 'PERK 05',
    title: 'Guided Project Feedback',
    subtitle: 'Structured review on your practical build',
    description:
      'Submit the AI Agent exercise you build using our templates to receive structured, rubric-based cohort feedback.',
    deliverables: [
      'Clear submission checklist and rubric shared inside Student LMS Portal',
      'Written actionable feedback within the cohort review window',
    ],
    formatLabel: 'Cohort Exercise Review',
    includedLabel: 'Included Free',
    footnote: 'Covers one submitted practice project per verified participant within the cohort review window.',
    displayOrder: 5,
  },
];

export const PORTAL_LEARN_CARDS = [
  {
    id: 'learn-1',
    title: 'AI Productivity & Prompt Systems',
    subtitle: 'Master structured prompting, custom assistants, and fast document workflows across ChatGPT, Claude, and Gemini.',
    tag: 'Live Foundations',
  },
  {
    id: 'learn-2',
    title: 'Live Supervised AI Agent & n8n Demo',
    subtitle: 'Watch mentors route forms, sheets, webhooks, and human-approved AI replies step by step — zero prior code needed.',
    tag: 'Hands-On Build',
  },
  {
    id: 'learn-3',
    title: 'Real Client Projects & Certificate Path',
    subtitle: 'Submit your practical build for merit review on AutoNeural client engagements and unlock ₹10,000 perks.',
    tag: 'AutoNeural Track',
  },
];

export const PORTAL_CHECKLIST_ITEMS = [
  {
    id: 'chk-laptop',
    title: 'Keep a laptop ready with Chrome / Edge',
    detail: 'Joining from a desktop or laptop makes following the live AI workflow & n8n build effortless.',
  },
  {
    id: 'chk-accounts',
    title: 'Create free ChatGPT, Claude & Google Gemini accounts',
    detail: 'Having assistant tabs open before the 2-hour session starts saves 15 minutes during guided practice.',
  },
  {
    id: 'chk-calendar',
    title: 'Block 2 hours on your weekend calendar',
    detail: 'Join your chosen Saturday or Sunday slot on time without distractions.',
  },
  {
    id: 'chk-email',
    title: 'Save your LMS Login ID (Email) & chosen Password',
    detail: 'Your live meeting link, practical templates, and ₹10,000 bonus pack live inside this Student Portal.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'What is covered in the ₹9 Live Weekend AI Masterclass?',
    answer:
      'Your ₹9 Weekend Masterclass covers practical AI productivity, structured prompting, a live hands-on n8n & AI Agent CRM workflow demonstration, ₹10,000 free perks, and your official completion certificate.',
  },
  {
    id: 'faq-2',
    question: 'Do I need any prior coding experience?',
    answer:
      'No coding experience is required. We start from scratch with ChatGPT, Claude, Gemini, spreadsheets, and Canva before walking through n8n workflows, CRM pipelines, and AI-assisted web builders.',
  },
  {
    id: 'faq-3',
    question: 'How do I access my workshop details after paying?',
    answer:
      'During registration you choose your own Password alongside your Email (Login ID). Right after Razorpay confirmation, you receive your confirmation email and booking code with joining instructions.',
  },
  {
    id: 'faq-4',
    question: 'How does the chance to work on real client projects at AutoNeural work?',
    answer:
      'Standout learners who actively participate and submit their practical AI workflow exercise are considered on merit for real AutoNeural client sprints mentored by our engineering leaders.',
  },
  {
    id: 'faq-5',
    question: 'Does AIT guarantee a job or salary, or claim university accreditation?',
    answer:
      'No — we stay completely transparent. You learn transferable skills to apply AI to real work, create digital assets/prototypes, and automate CRM/business processes. Outcomes depend on individual practice and scope; completion certificates accurately reflect AIT completion.',
  },
  {
    id: 'faq-6',
    question: 'Can I switch between Saturday and Sunday if my weekend schedule changes?',
    answer:
      'Yes. Each ₹9 seat covers your chosen 1-day live slot (Saturday OR Sunday), and you can update your cohort slot anytime.',
  },
];

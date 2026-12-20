'use client';

import { Briefcase, Code2, GraduationCap, Rocket } from 'lucide-react';
import { COHORT_HUMAN_AVATARS } from '@/data/webinarData';
import { CourseToolGlyph } from './CourseToolLogo';

const WHO_SHOULD_JOIN = [
  {
    title: 'Students & Fresh Graduates',
    personaLabel: COHORT_HUMAN_AVATARS[0].name,
    avatarUrl: COHORT_HUMAN_AVATARS[0].imageUrl,
    desc: 'Finish research & assignments 5x faster, build no-code AI apps & stand out in interviews.',
    icon: GraduationCap,
    cardAccent: 'border-blue-200 hover:border-[#2563EB]',
    iconBg: 'bg-blue-100 text-[#1D4ED8]',
  },
  {
    title: 'Employees & Managers',
    personaLabel: COHORT_HUMAN_AVATARS[2].name,
    avatarUrl: COHORT_HUMAN_AVATARS[2].imageUrl,
    desc: 'Master Excel AI formulas without memorizing them & generate PowerPoint decks in 60 seconds.',
    icon: Code2,
    cardAccent: 'border-emerald-200 hover:border-emerald-600',
    iconBg: 'bg-emerald-100 text-emerald-800',
  },
  {
    title: 'Freelancers & Consultants',
    personaLabel: COHORT_HUMAN_AVATARS[3].name,
    avatarUrl: COHORT_HUMAN_AVATARS[3].imageUrl,
    desc: 'Package AI automations, landing pages & client reports to launch a high-margin 2nd income.',
    icon: Briefcase,
    cardAccent: 'border-amber-200 hover:border-amber-500',
    iconBg: 'bg-amber-100 text-amber-800',
  },
  {
    title: 'Founders & Business Teams',
    personaLabel: COHORT_HUMAN_AVATARS[1].name,
    avatarUrl: COHORT_HUMAN_AVATARS[1].imageUrl,
    desc: 'Deploy 24/7 AI assistants, CRM lead capture pipelines & automated customer operations.',
    icon: Rocket,
    cardAccent: 'border-purple-200 hover:border-purple-600',
    iconBg: 'bg-purple-100 text-purple-800',
  },
];

const PRACTICAL_OUTCOMES = [
  {
    tool: 'excel',
    tag: 'EXCEL & DATA AI',
    title: 'Master Excel Formulas Without Memorizing Them',
    desc: 'Turn raw spreadsheets into clean dashboards, pivot summaries, and automated formulas using plain English.',
    cardClass: 'border-green-300 bg-gradient-to-br from-green-50/80 to-white',
    tagClass: 'text-green-800 bg-green-100',
  },
  {
    tool: 'powerpoint',
    tag: 'PRESENTATIONS IN 60 SEC',
    title: 'Create Executive Slide Decks Under a Minute',
    desc: 'Convert Word briefs, notes, or research into structured, visually balanced PowerPoint presentations automatically.',
    cardClass: 'border-amber-300 bg-gradient-to-br from-amber-50/80 to-white',
    tagClass: 'text-amber-900 bg-amber-100',
  },
  {
    tool: 'perplexity',
    tag: 'DEEP RESEARCH & REPORTS',
    title: 'Finish Any Research & Report in Half an Hour',
    desc: 'Combine Perplexity, NotebookLM & Claude to verify sources, synthesize PDFs, and draft client-ready reports.',
    cardClass: 'border-cyan-300 bg-gradient-to-br from-cyan-50/80 to-white',
    tagClass: 'text-cyan-900 bg-cyan-100',
  },
  {
    tool: 'vscode',
    tag: 'ZERO-CODE APP CODING',
    title: 'Build Working Tools & Apps With Zero Coding',
    desc: 'Use AI coding copilots in VS Code to generate scripts, web calculators, and landing pages step by step.',
    cardClass: 'border-sky-300 bg-gradient-to-br from-sky-50/80 to-white',
    tagClass: 'text-sky-900 bg-sky-100',
  },
  {
    tool: 'n8n',
    tag: '24/7 AI ASSISTANT',
    title: 'Automate Leads, Emails & Follow-Ups on Autopilot',
    desc: 'Connect forms, Google Sheets, WhatsApp, and AI classification in n8n so repetitive work runs while you sleep.',
    cardClass: 'border-rose-300 bg-gradient-to-br from-rose-50/80 to-white',
    tagClass: 'text-rose-900 bg-rose-100',
  },
  {
    tool: 'linkedin',
    tag: 'CAREER & 2ND INCOME',
    title: 'Future-Proof Your Role & Monetize AI Skills',
    desc: 'Upgrade your LinkedIn authority, ace AI-era interviews, and learn how freelancers price AI deliverables.',
    cardClass: 'border-indigo-300 bg-gradient-to-br from-indigo-50/80 to-white',
    tagClass: 'text-indigo-900 bg-indigo-100',
  },
];

export function OpportunityAndCurriculumSection() {
  return (
    <section
      id="who-should-join"
      className="scroll-mt-16 bg-[#F8FAFC] py-16 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <span className="inline-block rounded-md bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-900">
                Is This Workshop For You?
              </span>
              <h2 className="mt-2.5 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
                What You Will Accomplish Using{' '}
                <span className="text-[#2563EB]">AI Tools Live</span>
              </h2>
            </div>
            <span className="rounded-lg bg-amber-100 border border-amber-300 px-3 py-1.5 text-xs font-extrabold text-amber-900 self-start md:self-auto">
              Zero prior AI or coding background required
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRACTICAL_OUTCOMES.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border-2 p-5 sm:p-6 shadow-[0_12px_28px_-18px_rgba(11,17,32,0.2)] hover:-translate-y-0.5 transition-all ${item.cardClass}`}
              >
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/10">
                    <CourseToolGlyph tool={item.tool} className="h-8 w-8" />
                  </div>
                  <span className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${item.tagClass}`}>
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B1120] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#334155] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block rounded-md bg-blue-100 border border-blue-300 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D4ED8]">
                Built For Every Ambitious Learner
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1120]">
                Who Should Attend This ₹9 Live Cohort?
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO_SHOULD_JOIN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border-2 bg-white p-5 transition-all shadow-[0_10px_22px_-16px_rgba(17,19,24,0.22)] ${item.cardAccent}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-12 w-12 shrink-0 rounded-full overflow-hidden border-2 border-[#2563EB]/30 bg-[#EFF6FF] shadow-xs">
                        <img
                          src={item.avatarUrl}
                          alt={item.personaLabel}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#1D4ED8] leading-tight">
                        {item.personaLabel}
                      </span>
                    </div>
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h4 className="mt-3.5 font-display text-base font-extrabold text-[#111318]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#334155] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

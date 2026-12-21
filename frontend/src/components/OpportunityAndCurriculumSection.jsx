'use client';

import { Briefcase, Code2, GraduationCap, Rocket } from 'lucide-react';
import { COHORT_HUMAN_AVATARS } from '@/data/webinarData';
import { CourseToolGlyph } from './CourseToolLogo';

const WHO_SHOULD_JOIN = [
  {
    title: 'Students & Graduates',
    personaLabel: COHORT_HUMAN_AVATARS[0].name,
    avatarUrl: COHORT_HUMAN_AVATARS[0].imageUrl,
    desc: 'Faster research, sharper decks & real AI projects.',
    icon: GraduationCap,
    cardAccent: 'border-blue-200 hover:border-[#2563EB]',
    iconBg: 'bg-blue-100 text-[#1D4ED8]',
  },
  {
    title: 'Working Professionals',
    personaLabel: COHORT_HUMAN_AVATARS[2].name,
    avatarUrl: COHORT_HUMAN_AVATARS[2].imageUrl,
    desc: 'Automate Excel, reports & daily emails in minutes.',
    icon: Code2,
    cardAccent: 'border-emerald-200 hover:border-emerald-600',
    iconBg: 'bg-emerald-100 text-emerald-800',
  },
  {
    title: 'Freelancers & Creators',
    personaLabel: COHORT_HUMAN_AVATARS[3].name,
    avatarUrl: COHORT_HUMAN_AVATARS[3].imageUrl,
    desc: 'Deliver Canva decks, AI videos & n8n workflows.',
    icon: Briefcase,
    cardAccent: 'border-amber-200 hover:border-amber-500',
    iconBg: 'bg-amber-100 text-amber-800',
  },
  {
    title: 'Founders & Teams',
    personaLabel: COHORT_HUMAN_AVATARS[1].name,
    avatarUrl: COHORT_HUMAN_AVATARS[1].imageUrl,
    desc: 'Connect Forms, Sheets, Gmail & APIs on autopilot.',
    icon: Rocket,
    cardAccent: 'border-purple-200 hover:border-purple-600',
    iconBg: 'bg-purple-100 text-purple-800',
  },
];

// Strictly aligned 1:1 with official 4-module syllabus
const PRACTICAL_OUTCOMES = [
  {
    tool: 'chatgpt',
    tag: 'MODULE 01–02',
    title: 'Custom GPTs, Claude Projects & Gems',
    desc: 'Build personal AI assistants for emails, SOPs & structured outputs.',
    cardClass: 'border-emerald-300 bg-gradient-to-br from-emerald-50/80 to-white',
    tagClass: 'text-emerald-900 bg-emerald-100',
  },
  {
    tool: 'perplexity',
    tag: 'MODULE 01',
    title: 'Cited Research & PDF Synthesis Fast',
    desc: 'Verify sources & summarize long PDFs with Perplexity & NotebookLM.',
    cardClass: 'border-cyan-300 bg-gradient-to-br from-cyan-50/80 to-white',
    tagClass: 'text-cyan-900 bg-cyan-100',
  },
  {
    tool: 'canva',
    tag: 'MODULE 03',
    title: 'Brand Kits & Executive Pitch Decks',
    desc: 'Create clean 5–7 slide presentations & visuals with Canva & ChatGPT Images.',
    cardClass: 'border-purple-300 bg-gradient-to-br from-purple-50/80 to-white',
    tagClass: 'text-purple-900 bg-purple-100',
  },
  {
    tool: 'runway',
    tag: 'MODULE 03',
    title: 'AI Videos, Voiceovers & Short Edits',
    desc: 'Produce studio clips using Runway, ElevenLabs narration & CapCut.',
    cardClass: 'border-amber-300 bg-gradient-to-br from-amber-50/80 to-white',
    tagClass: 'text-amber-900 bg-amber-100',
  },
  {
    tool: 'excel',
    tag: 'MODULE 04',
    title: 'Clean Data in Excel & Google Sheets',
    desc: 'Turn messy sheets into clean tables, formulas & live trackers.',
    cardClass: 'border-green-300 bg-gradient-to-br from-green-50/80 to-white',
    tagClass: 'text-green-900 bg-green-100',
  },
  {
    tool: 'n8n',
    tag: 'MODULE 04',
    title: 'Automate With n8n, Webhooks & Postman',
    desc: 'Wire Forms, Sheets, Gmail & REST APIs with live JSON mapping.',
    cardClass: 'border-rose-300 bg-gradient-to-br from-rose-50/80 to-white',
    tagClass: 'text-rose-900 bg-rose-100',
  },
];

export function OpportunityAndCurriculumSection() {
  return (
    <section
      id="who-should-join"
      className="scroll-mt-16 bg-[#F8FAFC] py-14 sm:py-18 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-block rounded-md bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-900">
                Hands-On Outcomes
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
                What You&apos;ll <span className="text-[#2563EB]">Build Live</span>
              </h2>
            </div>
            <span className="rounded-lg bg-amber-100 border border-amber-300 px-3 py-1.5 text-xs font-extrabold text-amber-900 self-start md:self-auto">
              Zero coding background needed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRACTICAL_OUTCOMES.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border-2 p-5 shadow-[0_10px_24px_-18px_rgba(11,17,32,0.2)] hover:-translate-y-0.5 transition-all ${item.cardClass}`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/10">
                    <CourseToolGlyph tool={item.tool} className="h-7 w-7" />
                  </div>
                  <span className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${item.tagClass}`}>
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B1120] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#334155] leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-6">
            <span className="inline-block rounded-md bg-blue-100 border border-blue-300 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D4ED8]">
              Built For You
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1120]">
              Who Should Join This ₹9 Session?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO_SHOULD_JOIN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border-2 bg-white p-4 sm:p-5 transition-all shadow-[0_8px_20px_-16px_rgba(17,19,24,0.22)] ${item.cardAccent}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-11 w-11 shrink-0 rounded-full overflow-hidden border-2 border-[#2563EB]/30 bg-[#EFF6FF]">
                        <img
                          src={item.avatarUrl}
                          alt={item.personaLabel}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#1D4ED8] leading-tight truncate">
                        {item.personaLabel.split(' · ')[0]}
                      </span>
                    </div>
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h4 className="mt-3 font-display text-base font-extrabold text-[#111318]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#334155] leading-snug">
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

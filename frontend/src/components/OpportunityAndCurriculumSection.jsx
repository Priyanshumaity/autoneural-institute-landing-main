'use client';

import { Briefcase, Code2, GraduationCap, Rocket } from 'lucide-react';
import { COHORT_HUMAN_AVATARS } from '@/data/webinarData';

const WHO_SHOULD_JOIN = [
  {
    title: 'Students & Fresh Graduates',
    personaLabel: COHORT_HUMAN_AVATARS[0].name,
    avatarUrl: COHORT_HUMAN_AVATARS[0].imageUrl,
    desc: 'Study productivity, digital workflows, AI-assisted websites, and portfolio builds.',
    icon: GraduationCap,
  },
  {
    title: 'Employees & Professionals',
    personaLabel: COHORT_HUMAN_AVATARS[2].name,
    avatarUrl: COHORT_HUMAN_AVATARS[2].imageUrl,
    desc: 'Research, reporting, SOPs, spreadsheet analysis, task coordination, and workflow automation.',
    icon: Code2,
  },
  {
    title: 'Freelancers & Consultants',
    personaLabel: COHORT_HUMAN_AVATARS[3].name,
    avatarUrl: COHORT_HUMAN_AVATARS[3].imageUrl,
    desc: 'Brand kits, short video workflows, landing pages, n8n automations, and client delivery.',
    icon: Briefcase,
  },
  {
    title: 'Founders & Business Teams',
    personaLabel: COHORT_HUMAN_AVATARS[1].name,
    avatarUrl: COHORT_HUMAN_AVATARS[1].imageUrl,
    desc: 'Lead capture, CRM qualification pipelines, enquiry workflows, marketing, and operations.',
    icon: Rocket,
  },
];

export function OpportunityAndCurriculumSection() {
  return (
    <section
      id="who-should-join"
      className="scroll-mt-16 bg-[#F8F8F9] py-16 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                Built For Every Ambitious Learner
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318]">
                Who Is This Live Workshop Designed For?
              </h2>
            </div>
            <span className="text-xs font-bold text-[#4B5563]">
              Zero prior AI or coding background required
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO_SHOULD_JOIN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5 hover:border-[#2563EB]/50 transition-colors shadow-[0_6px_18px_-14px_rgba(17,19,24,0.2)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-12 w-12 shrink-0 rounded-full overflow-hidden border-2 border-[#2563EB]/25 bg-[#EFF6FF] shadow-xs">
                        <img
                          src={item.avatarUrl}
                          alt={item.personaLabel}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#2563EB] leading-tight">
                        {item.personaLabel}
                      </span>
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-extrabold text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#4B5563] leading-relaxed">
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

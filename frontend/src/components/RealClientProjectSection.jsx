'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Layers,
  Rocket,
  Users,
} from 'lucide-react';
import { CLIENT_SPRINT_IMAGE_URL } from '@/data/webinarData';
import { OriginalBrandLogo } from './CompanyLogoMark';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const CLIENT_PROJECT_PILLARS = [
  {
    step: '01',
    title: 'Real Client Problem Statements',
    desc: 'Move beyond toy exercises — work on live AI agent, workflow automation, and data engineering deliverables scoped for real AutoNeural client engagements.',
    icon: Briefcase,
  },
  {
    step: '02',
    title: 'Build Directly With Top Leaders',
    desc: 'Collaborate side-by-side with senior engineers and leaders from Microsoft, Jio, McKinsey, FYND, Deloitte, and IIT Kharagpur.',
    icon: Users,
  },
  {
    step: '03',
    title: 'Ship Verifiable Industry Work',
    desc: 'Earn real production architecture experience, code & workflow reviews, and high-trust project proof that stands out on resumes and interviews.',
    icon: Rocket,
  },
];

const SELECTION_HIGHLIGHTS = [
  'Complete your live weekend cohort & submit your practical AI Agent build inside the Student LMS Portal',
  'Top-performing learners are shortlisted by AutoNeural mentors for real client project sprints',
  'Work directly on scoped AI automations, agent pipelines, and production demos with leader feedback',
];

export function RealClientProjectSection({ config }) {
  return (
    <section
      id="client-projects"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#163A8C] via-[#0B1A40] to-[#050811] text-white py-16 sm:py-24 border-b border-white/10"
    >
      <div
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-[#38BDF8]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#F59E0B]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-md bg-[#FBBF24]/20 border border-[#FBBF24]/50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FDE68A]">
              Exclusive AutoNeural Opportunity
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.08]">
              Get a Chance to Work on a{' '}
              <span className="text-[#FBBF24] underline decoration-[#38BDF8] decoration-4 underline-offset-4">
                Real Client Project
              </span>{' '}
              at AutoNeural with Top Leaders.
            </h2>

            <p className="text-sm sm:text-base font-semibold text-blue-100/90 leading-relaxed">
              We don&apos;t stop at slides. Standout learners from the weekend workshop get
              shortlisted to collaborate on real AutoNeural client AI projects — guided directly by
              our engineering leaders and industry mentors.
            </p>

            <div className="rounded-2xl border-2 border-[#38BDF8]/35 bg-black/40 backdrop-blur-md p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#38BDF8]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                How You Qualify Inside This Cohort
              </div>
              <ul className="space-y-2.5">
                {SELECTION_HIGHLIGHTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-white/95 leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-200/85">
                Guided by Industry Leaders Associated With
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {['Microsoft', 'Jio', 'McKinsey & Company', 'FYND', 'Deloitte'].map((org) => (
                  <div
                    key={org}
                    className="rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-[#FBBF24]/30"
                  >
                    <OriginalBrandLogo name={org} size="xs" />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <HumanAvatarCluster
                variant="mentors"
                size="md"
                dark
                label="Build Directly With AutoNeural Engineering Leads"
                sublabel="Real sprint reviews, code feedback & workflow guidance"
              />
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/#hero-register"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-6 py-3.5 text-sm font-extrabold text-[#0B1120] hover:brightness-105 transition-all shadow-[0_14px_34px_-10px_rgba(245,158,11,0.65)]"
              >
                Start With Your ₹{config.offerPriceInr} Seat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-xs font-bold text-cyan-200">
                Selection based on live cohort project submission
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#38BDF8]/45 bg-[#070B14] shadow-xl">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={CLIENT_SPRINT_IMAGE_URL}
                  alt="Senior engineering leader mentoring builders on a live AutoNeural AI workflow sprint"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-white">
                  Mentored Client Project Sprints · Team Collaboration
                </span>
                <span className="rounded-md bg-emerald-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                  Real Production Work
                </span>
              </div>
            </div>
            {CLIENT_PROJECT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.step}
                  className="group rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-r from-white/[0.1] to-black/35 backdrop-blur-md p-5 sm:p-6 hover:border-[#FBBF24]/70 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#0B1120] shadow-md">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-extrabold text-[#38BDF8]">
                          STAGE {pillar.step}
                        </span>
                        <span className="h-px w-8 bg-[#38BDF8]/40" aria-hidden="true" />
                      </div>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium text-blue-100/85 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border-2 border-[#FBBF24]/60 bg-white text-[#0B1120] p-4 sm:p-5 flex items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 border border-amber-300">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display text-sm sm:text-base font-extrabold text-[#0B1120]">
                    AutoNeural Real-World AI Sprint
                  </div>
                  <div className="text-xs font-semibold text-[#334155]">
                    Direct mentor review + client workflow deployment track
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-gradient-to-r from-[#10B981] to-[#059669] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shrink-0">
                Merit Track
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

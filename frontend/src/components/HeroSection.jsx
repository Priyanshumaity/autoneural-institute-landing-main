'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  GraduationCap,
  Briefcase,
  Laptop,
  Layers,
  LogIn,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { formatInrNumber } from '@/utils/webinarLogic';
import { CountdownTimer } from './CountdownTimer';
import { CourseToolBadge } from './CourseToolLogo';

const HERO_CORE_TOOLS = [
  { tool: 'chatgpt', label: 'ChatGPT', accentClass: 'border-emerald-300 bg-emerald-50/90' },
  { tool: 'claude', label: 'Claude', accentClass: 'border-orange-300 bg-orange-50/90' },
  { tool: 'gemini', label: 'Gemini', accentClass: 'border-blue-300 bg-blue-50/90' },
  { tool: 'canva', label: 'Canva', accentClass: 'border-purple-300 bg-purple-50/90' },
  { tool: 'n8n', label: 'n8n', accentClass: 'border-rose-300 bg-rose-50/90' },
];

const HERO_HIGHLIGHTS = [
  {
    id: 'side-income',
    label: 'Build a Side Income',
    detail: 'Freelance & client workflows',
    Icon: Layers,
    iconClass: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
  },
  {
    id: 'no-tech-skills',
    label: 'No Prior Tech Skills',
    detail: 'Zero coding required',
    Icon: Laptop,
    iconClass: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
  },
  {
    id: 'save-hours',
    label: 'Save Hours Daily',
    detail: 'Automate repetitive tasks',
    Icon: Zap,
    iconClass: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
  },
  {
    id: 'grow-salary',
    label: 'Grow Your Salary',
    detail: 'Stand out with AI fluency',
    Icon: TrendingUp,
    iconClass: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
  },
];

export function HeroSection({ config, initialNowMs, serverOffsetMs }) {
  return (
    <section className="relative bg-[#F8FAFC] border-b border-[#CBD5E1] overflow-hidden">
      {/* Slim High-Contrast Urgency Bar */}
      <div className="bg-[#0B1120] text-white border-b border-amber-400/40">
        <div className="mx-auto max-w-7xl px-4 py-1.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded bg-[#FBBF24] px-2 py-0.5 text-[10px] font-extrabold text-[#0B1120]">
            <Zap className="h-3 w-3" aria-hidden="true" />
            LIVE {config.durationLabel.toUpperCase()}
          </span>
          <span className="text-white">
            {config.saturdayDate} or {config.sundayDate} · {config.scheduleTime}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#FBBF24]">•</span>
          <span className="hidden sm:inline text-[#FDE68A] font-extrabold">
            ₹10,500 Bonuses FREE Today
          </span>
        </div>
      </div>

      {/* Architectural Blueprint Grid Backdrop */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-0 hero-blueprint-grid"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 hero-blueprint-grid-major"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 hero-blueprint-dots"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_40%,rgba(255,255,255,0.96)_0%,rgba(248,250,252,0.68)_65%,transparent_100%)]"
          aria-hidden="true"
        />

        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-8 pb-6 sm:px-6 sm:pt-11 sm:pb-8 lg:px-8 lg:pt-12 lg:pb-9"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center space-y-5">
            {/* Primary 2-Line Headline & Value Proposition */}
            <div className="flex flex-col items-center space-y-3.5">
              <h1 className="font-display text-[26px] sm:text-[31px] md:text-[36px] lg:text-[46px] xl:text-[50px] font-extrabold tracking-tight text-[#0B1120] leading-[1.12] max-w-5xl">
                <span className="sm:whitespace-nowrap">
                  Master <span className="text-[#2563EB]">28 AI Tools</span> &amp; Automate Work
                </span>
                <br className="hidden sm:block" />{' '}
                <span className="sm:whitespace-nowrap">
                  in{' '}
                  <span className="highlight-marker-amber inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[#0B1120]">
                    {config.durationLabel} Live
                  </span>{' '}
                  — ₹{config.offerPriceInr}
                </span>
              </h1>

              <p
                data-testid="hero-outcome-copy"
                className="text-sm sm:text-[17px] font-medium text-[#334155] leading-relaxed max-w-2xl text-balance"
              >
                Create impactful{' '}
                <strong className="font-extrabold text-[#0B1120]">presentations</strong>, complete
                your daily IT work{' '}
                <strong className="font-extrabold text-[#0B1120]">faster</strong>, become a pro
                Excel user and automation expert. Work smarter, grow your income, and save valuable
                time.
              </p>
            </div>

            {/* Clean Inline Mentor Credential Strip (Repositioned & Light Editorial Style) */}
            <div
              data-testid="hero-mentor-credentials"
              className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 border-y border-[#E2E8F0] bg-white/75 backdrop-blur-xs px-5 py-2.5 w-full max-w-2xl text-xs sm:text-[13px]"
            >
              <div className="inline-flex items-center gap-2 text-[#475569]">
                <GraduationCap className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span>
                  Learn from{' '}
                  <strong className="font-extrabold text-[#0B1120]">
                    Ex-McKinsey &amp; IIITB Alumni
                  </strong>
                </span>
              </div>
              <span
                className="hidden sm:inline-block h-4 w-px bg-[#CBD5E1] shrink-0"
                aria-hidden="true"
              />
              <div className="inline-flex items-center gap-2 text-[#475569]">
                <Briefcase className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>
                  Experience from{' '}
                  <strong className="font-extrabold text-[#0B1120]">
                    Ex-Microsoft &amp; Jio
                  </strong>
                </span>
              </div>
            </div>

            {/* Core Covered Tool Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {HERO_CORE_TOOLS.map((t) => (
                <CourseToolBadge
                  key={t.tool}
                  tool={t.tool}
                  label={t.label}
                  accentClass={t.accentClass}
                />
              ))}
              <Link
                href="/#tools-covered"
                className="inline-flex items-center rounded-lg border border-dashed border-[#2563EB]/60 bg-white/90 px-3 py-1.5 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors"
              >
                + 23 more tools
              </Link>
            </div>

            {/* Pricing + Countdown Card */}
            <div className="w-full max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white/95 px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.18)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                <div className="flex items-baseline justify-center gap-2.5">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1120] tabular-nums">
                    ₹{config.offerPriceInr}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#64748B] line-through tabular-nums">
                    ₹{formatInrNumber(config.originalPriceInr)}
                  </span>
                  <span className="rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                    + ₹10,500 Bonuses
                  </span>
                </div>

                <CountdownTimer
                  deadlineIso={config.countdownDeadlineIso}
                  initialNowMs={initialNowMs}
                  serverOffsetMs={serverOffsetMs}
                  compact
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 pt-2.5 border-t border-[#E2E8F0] text-xs sm:text-sm font-bold text-[#0B1120]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  {config.saturdayDate} or {config.sundayDate}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {config.scheduleTime} · {config.meetingPlatform}
                </span>
              </div>
            </div>

            {/* Primary CTA + Secondary LMS Login */}
            <div className="w-full flex flex-col items-center gap-2.5 pt-0.5">
              <Link
                href="/checkout"
                className="animate-cta-catchy w-full max-w-2xl inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#EA580C] px-10 py-4 font-display text-lg sm:text-xl font-extrabold text-[#0B1120] border border-amber-300 shadow-[0_18px_36px_-14px_rgba(234,88,12,0.5)] hover:brightness-105 transition-all"
              >
                <span className="relative z-10">
                  Reserve My Seat · ₹{config.offerPriceInr}
                </span>
                <ArrowRight className="relative z-10 h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </Link>
              <Link
                href="/student"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white/95 px-5 py-2 text-sm font-bold text-[#0B1120] hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
              >
                <LogIn className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Already paid? Login to LMS</span>
              </Link>
            </div>
          </div>

          {/* Clean Light Architectural 4-Column Outcome Strip (Moved to Bottom Anchor) */}
          <div
            data-testid="hero-highlight-cards"
            className="mx-auto mt-7 sm:mt-8 max-w-5xl rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-xs shadow-[0_10px_28px_-20px_rgba(15,23,42,0.22)] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              {HERO_HIGHLIGHTS.map(({ id, label, detail, Icon, iconClass }, idx) => (
                <div
                  key={id}
                  className={`flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4 transition-colors hover:bg-[#F8FAFC] ${
                    idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#E2E8F0]' : ''
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconClass}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="font-display text-[13px] font-extrabold text-[#0B1120] leading-tight lg:whitespace-nowrap">
                      {label}
                    </div>
                    <div className="text-[11.5px] font-medium text-[#64748B] leading-snug mt-0.5 truncate">
                      {detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

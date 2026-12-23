'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  Laptop,
  Layers,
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
    Icon: Layers,
    iconBgClass: 'bg-amber-500/12 border-amber-400/25',
  },
  {
    id: 'no-tech-skills',
    label: 'No Prior Tech Skills',
    Icon: Laptop,
    iconBgClass: 'bg-sky-500/12 border-sky-400/25',
  },
  {
    id: 'save-hours',
    label: 'Save Hours Daily',
    Icon: Zap,
    iconBgClass: 'bg-amber-500/12 border-amber-400/25',
  },
  {
    id: 'grow-salary',
    label: 'Grow Your Salary',
    Icon: TrendingUp,
    iconBgClass: 'bg-emerald-500/12 border-emerald-400/25',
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

      {/* Detailed Architectural Blueprint Grid Backdrop */}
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_70%_at_50%_42%,rgba(255,255,255,0.94)_0%,rgba(248,250,252,0.58)_65%,transparent_100%)]"
          aria-hidden="true"
        />

        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center space-y-4 sm:space-y-[18px]">
            {/* Centered Mentor Credential Banner */}
            <div
              data-testid="hero-mentor-credentials"
              className="w-full max-w-2xl rounded-2xl p-[1px] bg-gradient-to-r from-[#3B82F6]/75 via-[#F59E0B]/60 to-[#FB923C]/70 shadow-[0_14px_30px_-16px_rgba(11,17,32,0.65)]"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center rounded-[15px] bg-gradient-to-r from-[#08152E] via-[#0B1120] to-[#1A1320] px-5 py-2.5 sm:px-7 sm:py-3 text-center sm:text-left gap-2.5 sm:gap-0">
                <div className="flex-1 flex flex-col items-center sm:items-start sm:pr-6">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-200 leading-tight">
                    Learn from
                  </span>
                  <span className="text-sm sm:text-[15px] font-extrabold text-[#FBBF24] leading-snug tracking-tight">
                    Ex-McKinsey &amp; IIITB Alumni
                  </span>
                </div>
                <div
                  className="hidden sm:block h-8 w-px bg-white/25 shrink-0"
                  aria-hidden="true"
                />
                <div
                  className="sm:hidden h-px w-24 bg-white/20"
                  aria-hidden="true"
                />
                <div className="flex-1 flex flex-col items-center sm:items-start sm:pl-6">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-200 leading-tight">
                    Industry Experience from
                  </span>
                  <span className="text-sm sm:text-[15px] font-extrabold text-[#FB923C] leading-snug tracking-tight">
                    Ex-Microsoft &amp; Jio
                  </span>
                </div>
              </div>
            </div>

            {/* Centered 2-Line Headline & Descriptive Copy */}
            <div className="flex flex-col items-center space-y-3">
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
                className="text-sm sm:text-[17px] font-medium text-[#1E293B] leading-relaxed max-w-2xl text-balance"
              >
                Create impactful{' '}
                <strong className="font-extrabold text-[#0B1120]">presentations</strong>, complete
                your daily IT work{' '}
                <strong className="font-extrabold text-[#0B1120]">faster</strong>, become a pro
                Excel user and automation expert. Work smarter, grow your income, and save valuable
                time.
              </p>
            </div>

            {/* 4 Compact Highlight Tiles */}
            <div
              data-testid="hero-highlight-cards"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 w-full max-w-[860px]"
            >
              {HERO_HIGHLIGHTS.map(({ id, label, Icon, iconBgClass }) => (
                <div
                  key={id}
                  className="group relative rounded-xl p-[1px] bg-gradient-to-b from-white/25 via-[#3B82F6]/30 to-[#F59E0B]/25 shadow-[0_8px_20px_-12px_rgba(11,17,32,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#FBBF24]/65 hover:via-[#60A5FA]/45 hover:to-[#F59E0B]/50"
                >
                  <div className="h-full rounded-[11px] bg-gradient-to-br from-[#0F1B33] via-[#0B1222] to-[#080D1A] px-2.5 py-2 sm:px-3 sm:py-2.5 flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <div
                      className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border ${iconBgClass} transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24]" aria-hidden="true" />
                    </div>
                    <span className="text-[11.5px] sm:text-[12px] lg:text-[13px] font-bold tracking-[-0.01em] text-slate-100 leading-tight text-left lg:whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered Row of Core Covered Tool Chips */}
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

            {/* Centered Pricing + Countdown Strip */}
            <div className="w-full max-w-2xl rounded-2xl border-2 border-[#F59E0B]/70 bg-white/95 px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_14px_34px_-18px_rgba(245,158,11,0.32)] space-y-2.5">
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

            {/* Centered Large Wide Shaking Primary CTA -> Dedicated Payment Page */}
            <div className="w-full flex flex-col items-center pt-0.5">
              <Link
                href="/checkout"
                className="animate-cta-catchy w-full max-w-2xl inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#EA580C] px-10 py-4 font-display text-lg sm:text-xl font-extrabold text-[#0B1120] border border-amber-300 shadow-[0_18px_36px_-14px_rgba(234,88,12,0.5)] hover:brightness-105 transition-all"
              >
                <span className="relative z-10">
                  Reserve My Seat · ₹{config.offerPriceInr}
                </span>
                <ArrowRight className="relative z-10 h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

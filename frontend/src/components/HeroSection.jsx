'use client';

import { Calendar, CheckCircle2, Clock, Sparkles, Zap } from 'lucide-react';
import { formatInrNumber } from '@/utils/webinarLogic';
import { CountdownTimer } from './CountdownTimer';
import { CourseToolBadge } from './CourseToolLogo';
import { HeroBookingForm } from './HeroBookingForm';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const HERO_WORKSHOP_PILLARS = [
  {
    index: '01.',
    title: 'Excel, Slides & Reports 10x Faster',
    detail: 'Build Excel formulas without memorizing them & generate full PPT decks under 60 sec.',
    accentBg: 'bg-gradient-to-b from-amber-50/90 to-white',
    indexColor: 'text-amber-700',
  },
  {
    index: '02.',
    title: '24/7 AI Assistant & Zero-Code Coding',
    detail: 'Create custom GPTs, web apps & live n8n workflows with zero prior coding skills.',
    accentBg: 'bg-gradient-to-b from-blue-50/90 to-white',
    indexColor: 'text-[#2563EB]',
  },
  {
    index: '03.',
    title: '₹10,500 Bonuses + Real Client Track',
    detail: 'Unlock 3 freelance & pricing toolkits free plus merit selection on AutoNeural client projects.',
    accentBg: 'bg-gradient-to-b from-emerald-50/90 to-white',
    indexColor: 'text-emerald-700',
  },
];

const HERO_TOOLS_STRIP = [
  { tool: 'chatgpt', label: 'ChatGPT', accentClass: 'border-emerald-300 bg-emerald-50/80' },
  { tool: 'claude', label: 'Claude', accentClass: 'border-orange-300 bg-orange-50/80' },
  { tool: 'excel', label: 'Excel AI', accentClass: 'border-green-300 bg-green-50/80' },
  { tool: 'powerpoint', label: 'PowerPoint AI', accentClass: 'border-amber-300 bg-amber-50/80' },
  { tool: 'gemini', label: 'Gemini', accentClass: 'border-blue-300 bg-blue-50/80' },
  { tool: 'perplexity', label: 'Perplexity', accentClass: 'border-cyan-300 bg-cyan-50/80' },
  { tool: 'n8n', label: 'n8n Agents', accentClass: 'border-rose-300 bg-rose-50/80' },
  { tool: 'vscode', label: 'VS Code AI', accentClass: 'border-sky-300 bg-sky-50/80' },
];

export function HeroSection({ config, initialNowMs, serverOffsetMs }) {
  const kpiItems = [
    {
      metric: `₹${config.offerPriceInr} Only`,
      label: `99% off ₹${formatInrNumber(config.originalPriceInr)} standard workshop pass`,
      accentBorder: 'border-t-[3px] border-t-[#F59E0B]',
      metricColor: 'text-[#B45309]',
    },
    {
      metric: `${config.durationLabel} Live`,
      label: `Interactive ${config.meetingPlatform} cohort · Zero coding needed`,
      accentBorder: 'border-t-[3px] border-t-[#2563EB]',
      metricColor: 'text-[#2563EB]',
    },
    {
      metric: '₹10,500 Bonuses',
      label: 'Client playbook, 25 blueprints & pricing kit free',
      accentBorder: 'border-t-[3px] border-t-[#10B981]',
      metricColor: 'text-[#047857]',
    },
    {
      metric: '12+ AI Tools',
      label: 'ChatGPT, Claude, Excel, PowerPoint, n8n & VS Code',
      accentBorder: 'border-t-[3px] border-t-[#7C3AED]',
      metricColor: 'text-[#6D28D9]',
    },
  ];

  return (
    <section className="relative bg-[#F8FAFC] border-b border-[#CBD5E1] overflow-hidden">
      <div className="bg-gradient-to-r from-[#0B1120] via-[#13295E] to-[#0B1120] text-white border-b border-white/15">
        <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-2 text-blue-100">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#FBBF24] px-2 py-0.5 text-[11px] font-extrabold text-[#0B1120]">
              <Zap className="h-3 w-3" aria-hidden="true" />
              SAVE 2+ HRS DAILY
            </span>
            <span className="font-bold text-white">Live AI Tools &amp; Automation Masterclass</span>
            <span aria-hidden="true" className="text-[#FBBF24]">·</span>
            <span className="text-[#93C5FD] font-bold">
              {config.saturdayDate} or {config.sundayDate}
            </span>
          </div>
          <div className="flex items-center gap-2 text-blue-100 tabular-nums">
            <span>{config.scheduleTime}</span>
            <span aria-hidden="true">·</span>
            <span>{config.durationLabel} Live ({config.meetingPlatform})</span>
            <span aria-hidden="true" className="hidden md:inline text-[#FBBF24]">·</span>
            <span className="hidden md:inline font-extrabold text-[#FDE68A]">
              ₹10,500 Bonuses Unlocked Free Before Midnight
            </span>
          </div>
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
          className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full bg-[#3B82F6]/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 right-1/3 h-80 w-80 rounded-full bg-[#F59E0B]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_70%_at_26%_35%,rgba(255,255,255,0.9)_0%,rgba(248,250,252,0.58)_62%,transparent_100%)]"
          aria-hidden="true"
        />

        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7 space-y-3.5 lg:pr-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] border border-[#93C5FD] px-2.5 py-1 text-[#1D4ED8]">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  AutoNeural AI Tools Workshop
                </span>
                <span className="rounded-lg bg-amber-100 border border-amber-300 px-2.5 py-1 text-amber-900">
                  Zero Coding Needed
                </span>
                <span className="rounded-lg bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-emerald-900">
                  4.8/5 Rated · Real Client Track
                </span>
              </div>

              <h1 className="font-display text-[30px] sm:text-[40px] lg:text-[45px] font-extrabold tracking-tight text-[#0B1120] leading-[1.07] max-w-2xl">
                Master 12+ AI Tools &amp; Build{' '}
                <span className="text-[#2563EB]">24/7 AI Workflows</span> in{' '}
                <span className="highlight-marker-amber inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[#0B1120]">
                  {config.durationLabel} Live
                </span>{' '}
                — for ₹{config.offerPriceInr}.
              </h1>

              <p className="text-sm sm:text-[15px] text-[#1E293B] leading-relaxed max-w-2xl font-medium">
                Become an AI-powered professional without writing a single line of code. Learn how
                engineers from{' '}
                <strong className="font-extrabold text-[#0B1120]">
                  Microsoft, Jio, McKinsey, FYND, Deloitte &amp; IIT Kharagpur
                </strong>{' '}
                automate{' '}
                <strong className="font-extrabold text-[#1D4ED8]">
                  Excel, PowerPoint, Research Reports &amp; n8n Agents
                </strong>{' '}
                to save 2+ hours daily, unlock a 2nd income, and qualify for{' '}
                <strong className="font-extrabold text-[#047857] underline decoration-emerald-500 decoration-2 underline-offset-4">
                  real client projects at AutoNeural
                </strong>
                .
              </p>

              {/* Prominent Highlighted AI Tool Logos Strip */}
              <div className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-3 sm:p-3.5 shadow-[0_12px_28px_-18px_rgba(37,99,235,0.28)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#1D4ED8]">
                    Highlighted AI Tools Covered Live
                  </span>
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                    100% Hands-On Demos
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {HERO_TOOLS_STRIP.map((t) => (
                    <CourseToolBadge
                      key={t.tool}
                      tool={t.tool}
                      label={t.label}
                      accentClass={t.accentClass}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-[#CBD5E1] bg-white/95 backdrop-blur-xs divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] shadow-[0_12px_32px_-20px_rgba(11,17,32,0.16)] overflow-hidden">
                {HERO_WORKSHOP_PILLARS.map((item) => (
                  <div key={item.index} className={`p-3.5 space-y-1 ${item.accentBg}`}>
                    <div className={`font-mono text-xs font-extrabold tabular-nums ${item.indexColor}`}>
                      {item.index}
                    </div>
                    <h2 className="font-display text-sm font-extrabold text-[#0B1120] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#334155] leading-snug font-medium">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border-2 border-[#F59E0B]/60 bg-gradient-to-r from-[#FFFBEB] via-white to-[#EFF6FF] p-3.5 sm:p-4 space-y-2.5 shadow-[0_14px_34px_-18px_rgba(245,158,11,0.35)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                      Limited Launch Pass · 99% Off Today
                    </div>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1120] tabular-nums">
                        ₹{config.offerPriceInr}
                      </span>
                      {config.gstLabel && (
                        <span className="text-xs font-extrabold text-[#1D4ED8]">
                          {config.gstLabel}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#64748B] line-through tabular-nums">
                        ₹{formatInrNumber(config.originalPriceInr)}
                      </span>
                      <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                        + ₹10,500 Bonuses Free
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                      Bonuses Expire Soon
                    </span>
                    <CountdownTimer
                      deadlineIso={config.countdownDeadlineIso}
                      initialNowMs={initialNowMs}
                      serverOffsetMs={serverOffsetMs}
                      compact
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2.5 border-t border-amber-200/80 text-xs font-bold text-[#0B1120]">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <span>
                      Pick 1 Day: {config.saturdayDate} or {config.sundayDate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#047857] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {config.scheduleTime} · {config.durationLabel} Live ({config.meetingPlatform})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-0.5">
                <HumanAvatarCluster
                  variant="mixed"
                  size="sm"
                  label="Led by 5 Industry Engineers & AI Architects"
                  sublabel="Beginner-friendly · Practical demos over slide theory"
                />
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#047857]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>One-time ₹{config.offerPriceInr} pass · Zero hidden fees</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <HeroBookingForm config={config} />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#CBD5E1] bg-white divide-y lg:divide-y-0 divide-x divide-[#E2E8F0] shadow-[0_12px_30px_-22px_rgba(11,17,32,0.16)] overflow-hidden">
            {kpiItems.map((item) => (
              <div key={item.metric} className={`px-4 py-3.5 sm:px-5 sm:py-4 ${item.accentBorder}`}>
                <div className={`font-display text-lg sm:text-xl font-extrabold tabular-nums ${item.metricColor}`}>
                  {item.metric}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#334155] leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

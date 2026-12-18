'use client';

import { Calendar, CheckCircle2, Clock } from 'lucide-react';
import { formatInrNumber } from '@/utils/webinarLogic';
import { CountdownTimer } from './CountdownTimer';
import { HeroBookingForm } from './HeroBookingForm';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const HERO_WORKSHOP_PILLARS = [
  {
    index: '01.',
    title: 'Live n8n & AI CRM Demo',
    detail: 'Watch lead capture, AI qualification & business automation built end-to-end.',
  },
  {
    index: '02.',
    title: '₹10,000 Perks Free',
    detail: '5 prompt playbooks, 25 workflow blueprints & ready templates included free.',
  },
  {
    index: '03.',
    title: 'Certificate & Client Track',
    detail: 'Verified AIT credential plus merit shortlisting for real client projects.',
  },
];

export function HeroSection({ config, initialNowMs, serverOffsetMs }) {
  const kpiItems = [
    {
      metric: `₹${config.offerPriceInr} Only`,
      label: `99% off ₹${formatInrNumber(config.originalPriceInr)} standard fee`,
    },
    {
      metric: `${config.durationLabel} Live`,
      label: `Interactive ${config.meetingPlatform} cohort · Zero coding`,
    },
    {
      metric: '₹10,000 Perks',
      label: '5 AI playbooks & 25 blueprints included free',
    },
    {
      metric: '5 Industry Mentors',
      label: 'Microsoft, Jio, McKinsey, Deloitte & IIT KGP',
    },
  ];

  return (
    <section className="relative bg-[#F8FAFC] border-b border-[#E2E8F0] overflow-hidden">
      <div className="bg-[#0B1120] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-2 text-blue-100">
            <span className="font-bold text-white">Live Weekend AI &amp; Automation Masterclass</span>
            <span aria-hidden="true" className="text-[#60A5FA]">·</span>
            <span>Pick {config.saturdayDate} or {config.sundayDate}</span>
          </div>
          <div className="flex items-center gap-2 text-[#93C5FD] tabular-nums">
            <span>{config.scheduleTime}</span>
            <span aria-hidden="true">·</span>
            <span>{config.durationLabel} Live ({config.meetingPlatform})</span>
            <span aria-hidden="true" className="hidden md:inline">·</span>
            <span className="hidden md:inline font-bold text-white">
              Includes ₹10,000 Perks Free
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_25%_35%,rgba(255,255,255,0.88)_0%,rgba(248,250,252,0.52)_58%,transparent_100%)]"
          aria-hidden="true"
        />

        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-10"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7 space-y-5 lg:pr-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#475569]">
                <span className="text-[#2563EB]">AutoNeural Weekend Cohort</span>
                <span aria-hidden="true">·</span>
                <span>Beginner-Friendly</span>
                <span aria-hidden="true">·</span>
                <span>Live Q&amp;A + Real Client Project Track</span>
              </div>

              <h1 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-tight text-[#0B1120] leading-[1.06] max-w-2xl">
                Build Real AI Agents &amp; Business Automation in{' '}
                <span className="text-[#2563EB]">2 Live Hours</span> — for ₹{config.offerPriceInr}.
              </h1>

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl font-medium">
                Join our live ₹{config.offerPriceInr} weekend masterclass led by engineers from{' '}
                <strong className="font-bold text-[#0B1120]">
                  Microsoft, Jio, McKinsey, FYND, Deloitte, TCS &amp; IIT Kharagpur
                </strong>
                . Watch a live n8n &amp; AI CRM workflow built step-by-step and qualify for{' '}
                <strong className="font-bold text-[#0B1120] underline decoration-[#2563EB] decoration-2 underline-offset-4">
                  real client projects at AutoNeural
                </strong>
                .
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-[#CBD5E1] bg-white/95 backdrop-blur-xs divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] shadow-[0_12px_32px_-20px_rgba(11,17,32,0.16)]">
                {HERO_WORKSHOP_PILLARS.map((item) => (
                  <div key={item.index} className="p-4 space-y-1.5">
                    <div className="font-mono text-xs font-extrabold text-[#2563EB] tabular-nums">
                      {item.index}
                    </div>
                    <h2 className="font-display text-sm font-extrabold text-[#0B1120] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed font-medium">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#CBD5E1] bg-white/95 backdrop-blur-xs p-4 sm:p-5 space-y-3.5 shadow-[0_12px_32px_-20px_rgba(11,17,32,0.14)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      Limited Launch Pass · 99% Off Standard Fee
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-2.5">
                      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1120] tabular-nums">
                        ₹{config.offerPriceInr}
                      </span>
                      {config.gstLabel && (
                        <span className="text-xs font-extrabold text-[#2563EB]">
                          {config.gstLabel}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#64748B] line-through tabular-nums">
                        ₹{formatInrNumber(config.originalPriceInr)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#475569]">
                      Cohort Closes In
                    </span>
                    <CountdownTimer
                      deadlineIso={config.countdownDeadlineIso}
                      initialNowMs={initialNowMs}
                      serverOffsetMs={serverOffsetMs}
                      compact
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#E2E8F0] text-xs font-bold text-[#0B1120]">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <span>
                      Pick 1 Day: {config.saturdayDate} or {config.sundayDate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {config.scheduleTime} · {config.durationLabel} Live ({config.meetingPlatform})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <HumanAvatarCluster
                  variant="mixed"
                  size="sm"
                  label="Led by 5 Industry Engineers & AI Architects"
                  sublabel="Beginner-friendly · Practical demos over slide theory"
                />
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1120]">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  <span>One-time ₹{config.offerPriceInr} pass · Zero hidden fees</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <HeroBookingForm config={config} />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#CBD5E1] bg-white divide-y lg:divide-y-0 divide-x divide-[#E2E8F0] shadow-[0_12px_30px_-22px_rgba(11,17,32,0.16)]">
            {kpiItems.map((item) => (
              <div key={item.metric} className="px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#0B1120] tabular-nums">
                  {item.metric}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#475569] leading-snug">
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

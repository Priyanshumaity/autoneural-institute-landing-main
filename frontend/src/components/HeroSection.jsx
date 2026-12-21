'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, Clock, Zap } from 'lucide-react';
import { ISO_CERTIFIED_LOGO_URL } from '@/data/webinarData';
import { formatInrNumber } from '@/utils/webinarLogic';
import { CountdownTimer } from './CountdownTimer';
import { CourseToolBadge } from './CourseToolLogo';
import { HeroBookingForm } from './HeroBookingForm';

const HERO_CORE_TOOLS = [
  { tool: 'chatgpt', label: 'ChatGPT', accentClass: 'border-emerald-300 bg-emerald-50/90' },
  { tool: 'claude', label: 'Claude', accentClass: 'border-orange-300 bg-orange-50/90' },
  { tool: 'gemini', label: 'Gemini', accentClass: 'border-blue-300 bg-blue-50/90' },
  { tool: 'canva', label: 'Canva', accentClass: 'border-purple-300 bg-purple-50/90' },
  { tool: 'n8n', label: 'n8n', accentClass: 'border-rose-300 bg-rose-50/90' },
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_68%_at_25%_38%,rgba(255,255,255,0.92)_0%,rgba(248,250,252,0.56)_65%,transparent_100%)]"
          aria-hidden="true"
        />

        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Clean, Decluttered Left Conversion Column */}
            <div className="lg:col-span-7 space-y-6 lg:pr-4">
              <div className="space-y-4">
                <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-extrabold tracking-tight text-[#0B1120] leading-[1.06] max-w-xl">
                  Master <span className="text-[#2563EB]">28 AI Tools</span> &amp; Automate Work in{' '}
                  <span className="highlight-marker-amber inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[#0B1120]">
                    {config.durationLabel} Live
                  </span>{' '}
                  — ₹{config.offerPriceInr}
                </h1>

                <p className="text-base sm:text-lg font-bold text-[#1E293B] leading-snug max-w-xl">
                  No coding. Save <span className="text-[#2563EB] font-extrabold">2+ hrs daily</span>{' '}
                  with ChatGPT, Claude, Canva, Runway, n8n &amp; HubSpot.
                </p>
              </div>

              {/* Single Clean Row of Core Covered Tool Chips */}
              <div className="flex flex-wrap items-center gap-2">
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
                  className="inline-flex items-center rounded-lg border border-dashed border-[#2563EB]/60 bg-white/90 px-2.5 py-1.5 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors"
                >
                  + 23 more tools
                </Link>
              </div>

              {/* Compact Pricing + Countdown Strip */}
              <div className="rounded-2xl border-2 border-[#F59E0B]/70 bg-white/95 p-4 sm:p-5 shadow-[0_14px_34px_-18px_rgba(245,158,11,0.32)] max-w-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-4xl font-extrabold text-[#0B1120] tabular-nums">
                      ₹{config.offerPriceInr}
                    </span>
                    <span className="text-lg font-bold text-[#64748B] line-through tabular-nums">
                      ₹{formatInrNumber(config.originalPriceInr)}
                    </span>
                    <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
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

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2.5 border-t border-[#E2E8F0] text-xs font-bold text-[#0B1120]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    {config.saturdayDate} or {config.sundayDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    {config.scheduleTime} · {config.meetingPlatform}
                  </span>
                </div>
              </div>

              {/* Catchy Shaking Primary CTA + Subtle ISO Trust Badge */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#hero-register"
                  className="animate-cta-catchy inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#EA580C] px-7 py-4 font-display text-base sm:text-lg font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all"
                >
                  <span className="relative z-10">
                    Reserve My ₹{config.offerPriceInr} Seat
                  </span>
                  <ArrowRight className="relative z-10 h-5 w-5" aria-hidden="true" />
                </Link>
                <div className="flex items-center gap-2.5">
                  <img
                    src={ISO_CERTIFIED_LOGO_URL}
                    alt="ISO 9001:2015 Certified"
                    className="h-9 w-9 object-contain shrink-0"
                  />
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#047857] leading-tight">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>ISO 9001:2015 · Microsoft, Jio, McKinsey &amp; IIT KGP Mentors</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side Booking Form */}
            <div className="lg:col-span-5 relative">
              <HeroBookingForm config={config} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

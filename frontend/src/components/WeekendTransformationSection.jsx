'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu, Sparkles, XCircle } from 'lucide-react';
import { AI_TOOL_SHOWCASE, COURSE_OVERVIEW_HUMAN_IMAGE_URL } from '@/data/webinarData';
import { CourseToolGlyph } from './CourseToolLogo';

const BEFORE_POINTS = [
  'Spending hours manually writing Excel VLOOKUP/XLOOKUP formulas and cleaning messy sheets',
  'Wasting evenings formatting PowerPoint slides, pitch decks, and management reports',
  'Typing basic one-line prompts into ChatGPT and getting generic, unusable answers',
  'Feeling left behind as AI transforms roles — without a 24/7 AI workflow or automation portfolio',
];

const AFTER_POINTS = [
  'Build complex Excel dashboards & full PowerPoint presentations in under 60 seconds using AI',
  'Complete deep research, PDF analysis & client reports in 30 minutes with Perplexity & NotebookLM',
  'Code functional web apps & automate 24/7 CRM/WhatsApp workflows in n8n with zero coding skills',
  'Unlock ₹10,500 fast-action bonuses, your verified AIT certificate & real client project consideration',
];

export function WeekendTransformationSection({ config }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-amber-900">
              3-Hour Live AI Tools &amp; Automation Workshop
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1120] leading-[1.08]">
              Go From Manual Busywork to{' '}
              <span className="text-[#2563EB]">AI-Powered Speed</span> Across{' '}
              <span className="highlight-marker-amber rounded-md px-1.5 text-[#0B1120]">
                12+ Daily Tools
              </span>
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#334155] leading-relaxed max-w-2xl">
              Your {config.durationLabel} live weekend session walks you step by step through
              practical AI workflows — showing you how to save 2+ hours every single day across
              spreadsheets, slide decks, research, coding, and n8n automation.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-1 max-w-xl">
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-amber-900 tabular-nums">
                  {config.durationLabel} Live
                </div>
                <div className="text-[11px] font-bold text-amber-800">Interactive Cohort</div>
              </div>
              <div className="rounded-2xl border-2 border-blue-300 bg-blue-50/70 p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#1D4ED8] tabular-nums">
                  12+ Tools
                </div>
                <div className="text-[11px] font-bold text-[#0B1120]">Excel, PPT, n8n &amp; AI</div>
              </div>
              <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-emerald-800">
                  Zero Code
                </div>
                <div className="text-[11px] font-bold text-emerald-900">Beginner-Friendly</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border-2 border-[#38BDF8]/50 bg-gradient-to-br from-[#163A8C] via-[#0B1A42] to-[#050811] p-2.5 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#0B1120]">
                {!imgError ? (
                  <img
                    src={COURSE_OVERVIEW_HUMAN_IMAGE_URL}
                    alt="AI builder automating live CRM workflows, Excel sheets, and slide decks"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover animate-human-float"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#163A8C] to-[#0B1120] text-white p-6 text-center">
                    <Cpu className="h-12 w-12 text-[#FBBF24] mb-3" aria-hidden="true" />
                    <div className="font-display text-lg font-extrabold">
                      Live Human-in-the-Loop AI Workflows
                    </div>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/95 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0B1120]">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-extrabold leading-tight">
                        24/7 AI Assistant &amp; Workflows
                      </div>
                      <div className="text-[11px] font-semibold text-amber-200">
                        Excel · PowerPoint · Claude · n8n
                      </div>
                    </div>
                  </div>
                  <span className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[10px] font-extrabold text-white shrink-0">
                    Live Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlighted AI Tools Logo Showcase Grid */}
        <div
          id="tools-covered"
          className="scroll-mt-20 rounded-[28px] border-2 border-[#CBD5E1] bg-gradient-to-b from-[#F8FAFC] via-white to-[#EFF6FF]/60 p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(37,99,235,0.28)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <span className="inline-block rounded-md bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                Highlighted AI Tool Stack
              </span>
              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1120]">
                12+ Game-Changing AI Tools You Will{' '}
                <span className="text-[#2563EB]">Master Live</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#334155] max-w-md">
              Don&apos;t get replaced by AI — become the person in your team who knows how to command
              every major AI tool effortlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {AI_TOOL_SHOWCASE.map((item) => (
              <div
                key={item.tool}
                className={`group rounded-2xl border-2 p-4 shadow-[0_10px_24px_-18px_rgba(11,17,32,0.22)] hover:-translate-y-0.5 transition-all ${item.ringClass}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/10 group-hover:scale-105 transition-transform">
                    <CourseToolGlyph tool={item.tool} className="h-8 w-8" />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-[10px] font-extrabold uppercase tracking-wider ${item.badgeTextClass}`}>
                      {item.role}
                    </div>
                    <h4 className="font-display text-sm sm:text-base font-extrabold text-[#0B1120] leading-tight truncate">
                      {item.name}
                    </h4>
                  </div>
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#334155] leading-relaxed">
                  {item.useCase}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border-2 border-rose-200 bg-gradient-to-b from-rose-50/70 to-white p-6 sm:p-8">
            <div className="inline-block rounded-md bg-rose-100 border border-rose-200 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-800 mb-4">
              Before AutoNeural AI Workshop
            </div>
            <ul className="space-y-4">
              {BEFORE_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#334155]">
                  <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-[#38BDF8]/50 bg-gradient-to-br from-[#14378A] via-[#0B1A42] to-[#060912] text-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_22px_50px_-24px_rgba(15,42,107,0.5)]">
            <div>
              <div className="inline-block rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300 mb-4">
                After Your {config.durationLabel} Live Session
              </div>
              <ul className="space-y-4">
                {AFTER_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base font-semibold text-white/95">
                    <CheckCircle2 className="h-5 w-5 text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs sm:text-sm font-semibold text-amber-200">
                Choose {config.saturdayDate} or {config.sundayDate} · {config.scheduleTime}
              </span>
              <Link
                href="/#hero-register"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#0B1120] hover:brightness-105 transition-all shadow-md"
              >
                Reserve Seat · ₹{config.offerPriceInr}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

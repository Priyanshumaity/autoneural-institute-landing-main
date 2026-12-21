'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu, Sparkles, XCircle } from 'lucide-react';
import { AI_TOOL_SHOWCASE, COURSE_OVERVIEW_HUMAN_IMAGE_URL } from '@/data/webinarData';
import { CourseToolGlyph } from './CourseToolLogo';

const BEFORE_POINTS = [
  'Manual Excel cleanup & broken formulas',
  'Hours spent building slides & visuals manually',
  'Basic prompts giving weak, generic replies',
  'No automation, CRM or AI app stack yet',
];

const AFTER_POINTS = [
  'Fast insights in Excel, Sheets & Notion',
  'Canva, Firefly, Runway, Kling & ElevenLabs assets',
  'Custom GPTs, Claude Projects & Gemini Gems',
  'Live n8n, HubSpot, Lovable & Supabase stack',
];

export function WeekendTransformationSection({ config }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white py-14 sm:py-18 border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-amber-900">
              {config.durationLabel} Live Workshop
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120] leading-[1.08]">
              Cut Busywork.{' '}
              <span className="text-[#2563EB]">Work 10x Faster</span> With{' '}
              <span className="highlight-marker-amber rounded-md px-1.5 text-[#0B1120]">
                28 AI Tools
              </span>
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#334155]">
              Every major AI, design, video, data, automation &amp; web tool — zero fluff.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-1 max-w-lg">
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/75 p-3">
                <div className="font-display text-lg font-extrabold text-amber-900 tabular-nums">
                  {config.durationLabel}
                </div>
                <div className="text-[11px] font-bold text-amber-800">Live Session</div>
              </div>
              <div className="rounded-2xl border-2 border-blue-300 bg-blue-50/75 p-3">
                <div className="font-display text-lg font-extrabold text-[#1D4ED8] tabular-nums">
                  28 Tools
                </div>
                <div className="text-[11px] font-bold text-[#0B1120]">Covered Stack</div>
              </div>
              <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/75 p-3">
                <div className="font-display text-lg font-extrabold text-emerald-800">
                  Zero Code
                </div>
                <div className="text-[11px] font-bold text-emerald-900">Beginner Friendly</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] border-2 border-[#38BDF8]/50 bg-gradient-to-br from-[#163A8C] via-[#0B1A42] to-[#050811] p-2 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.42)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0B1120]">
                {!imgError ? (
                  <img
                    src={COURSE_OVERVIEW_HUMAN_IMAGE_URL}
                    alt="Live AI workflow demo with ChatGPT, Canva, Runway, n8n and HubSpot"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover animate-human-float"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#163A8C] to-[#0B1120] text-white p-6 text-center">
                    <Cpu className="h-10 w-10 text-[#FBBF24] mb-2" aria-hidden="true" />
                    <div className="font-display text-base font-extrabold">
                      Live Hands-On AI Demos
                    </div>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0B1120]">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold">
                      ChatGPT · Canva · Runway · n8n · Lovable
                    </span>
                  </div>
                  <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-extrabold text-white shrink-0">
                    Live Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All 28 Covered Tools Grid (Zero 8-week course mentions) */}
        <div
          id="tools-covered"
          className="scroll-mt-20 rounded-[26px] border-2 border-[#CBD5E1] bg-gradient-to-b from-[#F8FAFC] via-white to-[#EFF6FF]/60 p-5 sm:p-7 shadow-[0_18px_44px_-28px_rgba(37,99,235,0.28)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <span className="inline-block rounded-md bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                AI Tool Stack
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1120]">
                All <span className="text-[#2563EB]">28 AI Tools</span> Covered
              </h3>
            </div>
            <span className="rounded-lg bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-900">
              Assistants · Design · Video · Data · Automation · Web
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {AI_TOOL_SHOWCASE.map((item) => (
              <div
                key={item.tool}
                className={`group flex flex-col items-center text-center rounded-2xl border-2 p-2.5 sm:p-3 shadow-[0_6px_16px_-14px_rgba(11,17,32,0.25)] hover:-translate-y-0.5 transition-all ${item.ringClass}`}
              >
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/10 group-hover:scale-105 transition-transform">
                  <CourseToolGlyph tool={item.tool} className="h-7 w-7" />
                </div>
                <h4 className="mt-2 font-display text-xs font-extrabold text-[#0B1120] leading-tight">
                  {item.name}
                </h4>
                <span className={`mt-0.5 text-[10px] font-bold leading-tight ${item.badgeTextClass}`}>
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Punchy Before vs After */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-3xl border-2 border-rose-200 bg-gradient-to-b from-rose-50/70 to-white p-6">
            <div className="inline-block rounded-md bg-rose-100 border border-rose-200 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-800 mb-4">
              Before This Workshop
            </div>
            <ul className="space-y-3">
              {BEFORE_POINTS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#334155]">
                  <XCircle className="h-5 w-5 text-rose-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-[#38BDF8]/50 bg-gradient-to-br from-[#14378A] via-[#0B1A42] to-[#060912] text-white p-6 flex flex-col justify-between shadow-[0_20px_46px_-24px_rgba(15,42,107,0.5)]">
            <div>
              <div className="inline-block rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300 mb-4">
                After {config.durationLabel} Live
              </div>
              <ul className="space-y-3">
                {AFTER_POINTS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-bold text-white">
                    <CheckCircle2 className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-amber-200">
                {config.saturdayDate} or {config.sundayDate} · {config.scheduleTime}
              </span>
              <Link
                href="/#hero-register"
                className="animate-cta-catchy inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all"
              >
                <span className="relative z-10">Reserve Seat · ₹{config.offerPriceInr}</span>
                <ArrowRight className="relative z-10 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

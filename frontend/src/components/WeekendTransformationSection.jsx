'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu, Sparkles, XCircle } from 'lucide-react';
import { COURSE_OVERVIEW_HUMAN_IMAGE_URL } from '@/data/webinarData';

const BEFORE_POINTS = [
  'Typing basic one-line prompts into ChatGPT and getting generic answers',
  'Spending hours manually sorting leads, emails, presentations, and spreadsheets',
  'Unsure how n8n workflows, APIs, CRM lead pipelines, and AI websites fit together',
  'No tested portfolio prototype or human-in-the-loop automation system to show employers or clients',
];

const AFTER_POINTS = [
  'Build practical prompting, AI agents, and business automation workflows step by step',
  'Watch a live n8n workflow, structured extraction, and supervised AI Agent demo step-by-step',
  'Access reusable prompt templates, 25 automation blueprints, and ₹10,000 free practical perks',
  'Unlock your verified AIT certificate & merit consideration for real AutoNeural client projects',
];

export function WeekendTransformationSection({ config }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
              Live Weekend AI &amp; Automation Masterclass
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1120] leading-[1.08]">
              Go From Casual Prompting to Practical AI Workflows, Automation &amp; CRM
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed max-w-2xl">
              Your {config.durationLabel} live weekend session walks you step by step through
              practical AI systems — showing you exactly how everyday prompts connect with n8n
              workflows, CRM lead pipelines, and AI web apps.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-1 max-w-xl">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#0B1120] tabular-nums">
                  {config.durationLabel} Live
                </div>
                <div className="text-[11px] font-bold text-[#475569]">Interactive Cohort</div>
              </div>
              <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#2563EB] tabular-nums">
                  Live Demo
                </div>
                <div className="text-[11px] font-bold text-[#0B1120]">n8n &amp; AI CRM</div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#0B1120]">
                  Zero Code
                </div>
                <div className="text-[11px] font-bold text-[#475569]">Beginner-Friendly</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border-2 border-[#2563EB]/30 bg-gradient-to-br from-[#163A8C] via-[#0B1A42] to-[#050811] p-2.5 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#0B1120]">
                {!imgError ? (
                  <img
                    src={COURSE_OVERVIEW_HUMAN_IMAGE_URL}
                    alt="AI builder automating live CRM workflows and digital assets"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover animate-human-float"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#163A8C] to-[#0B1120] text-white p-6 text-center">
                    <Cpu className="h-12 w-12 text-[#93C5FD] mb-3" aria-hidden="true" />
                    <div className="font-display text-lg font-extrabold">
                      Live Human-in-the-Loop AI Workflows
                    </div>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]">
                      <Sparkles className="h-4 w-4 text-white" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-extrabold leading-tight">
                        Human-Guided AI Workflows
                      </div>
                      <div className="text-[11px] font-semibold text-blue-200/85">
                        n8n · CRM · AI Agents · Websites
                      </div>
                    </div>
                  </div>
                  <span className="rounded-lg bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-extrabold text-[#93C5FD] shrink-0">
                    Live Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-[#E5E7EB] bg-[#F8F8F9] p-6 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-4">
              Before AutoNeural Masterclass
            </div>
            <ul className="space-y-4">
              {BEFORE_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#4B5563]">
                  <XCircle className="h-5 w-5 text-[#9CA3AF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-[1.5px] border-[#3B82F6]/40 bg-gradient-to-br from-[#14378A] via-[#0B1A42] to-[#060912] text-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_22px_50px_-24px_rgba(15,42,107,0.5)]">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-4">
                After Your {config.durationLabel} Live Session
              </div>
              <ul className="space-y-4">
                {AFTER_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-white/90">
                    <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs sm:text-sm font-semibold text-white/75">
                Choose {config.saturdayDate} or {config.sundayDate} · {config.scheduleTime}
              </span>
              <Link
                href="/#hero-register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1D4ED8] transition-colors"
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

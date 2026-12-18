'use client';

import { ShieldCheck } from 'lucide-react';
import { CollegeCrestSvg, OriginalBrandLogo } from './CompanyLogoMark';

const ROW_ONE_COMPANIES = [
  { name: 'Microsoft', note: 'Former Software Engineer' },
  { name: 'McKinsey & Company', note: 'Former Associate' },
  { name: 'Jio', note: 'Creator of JioMart OS (3,500+ Stores)' },
  { name: 'Deloitte', note: 'Ex-Deloitte USI Enterprise Tech' },
  { name: 'Tata Consultancy Services', note: 'Enterprise Software Engineering' },
];

const ROW_TWO_COMPANIES = [
  { name: 'FYND', note: 'Engineering Manager' },
  { name: 'Ratl.ai', note: 'Founder / Co-founder' },
  { name: 'SAS', note: 'Former Software Engineer' },
  { name: 'Infosys', note: 'Former Software Engineer' },
  { name: 'Solytics Partners', note: 'Senior Software Engineer' },
];

const PREMIER_COLLEGES = [
  {
    name: 'IIT Kharagpur',
    shortTag: 'IIT KGP',
    degreeLine: 'Builder & AI Automations Lead',
    highlight: 'AI Automations, Web & Growth Systems',
  },
  {
    name: 'IIIT Bangalore',
    shortTag: 'IIIT-B',
    degreeLine: 'Graduate · 15+ Yrs Experience',
    highlight: 'Enterprise Generative AI Leadership',
  },
  {
    name: 'KIIT University',
    shortTag: 'KIIT',
    degreeLine: "B.Tech & Master's Alumnus",
    highlight: 'Ex-Microsoft & JioMart OS Creator',
  },
  {
    name: 'VIT Vellore',
    shortTag: 'VIT',
    degreeLine: 'Engineering Graduate · 5+ Yrs',
    highlight: 'Production Software & AI APIs',
  },
  {
    name: 'IMI New Delhi',
    shortTag: 'IMI DELHI',
    degreeLine: 'MBA Alumnus · Enterprise Systems',
    highlight: 'System Design Specialist III',
  },
  {
    name: 'WBUT Kolkata',
    shortTag: 'WBUT',
    degreeLine: 'B.Tech Engineering Alumnus',
    highlight: 'Enterprise Architecture & Delivery',
  },
];

export function CompanyFlexWall() {
  return (
    <section
      id="companies"
      className="scroll-mt-16 bg-[#F8F8F9] py-16 sm:py-22 border-b border-[#E5E7EB] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
              Verified Industry Pedigree
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
              Where Our Mentors Have <span className="text-[#2563EB]">Built &amp; Led</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base font-medium text-[#4B5563]">
              Real production engineering, consulting, and enterprise AI experience from 10 global
              organizations — hover to pause any row.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] self-start lg:self-auto">
            <ShieldCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            10 Verified Organizations · 6 Premier Campuses
          </div>
        </div>
      </div>

      <div className="marquee-track relative space-y-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F8F8F9] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F8F8F9] to-transparent"
          aria-hidden="true"
        />

        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-4 pr-4">
            {[...ROW_ONE_COMPANIES, ...ROW_ONE_COMPANIES].map((co, index) => (
              <div
                key={`r1-${co.name}-${index}`}
                className="flex min-w-[235px] sm:min-w-[260px] flex-col justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-[0_6px_20px_-14px_rgba(17,19,24,0.18)] hover:border-[#2563EB]/60 transition-colors"
              >
                <div className="flex items-center min-h-[34px]">
                  <OriginalBrandLogo name={co.name} size="md" />
                </div>
                <div className="pt-2 border-t border-[#F3F4F6] text-xs font-bold text-[#4B5563]">
                  {co.note}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right gap-4 pr-4">
            {[...ROW_TWO_COMPANIES, ...ROW_TWO_COMPANIES].map((co, index) => (
              <div
                key={`r2-${co.name}-${index}`}
                className="flex min-w-[235px] sm:min-w-[260px] flex-col justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-[0_6px_20px_-14px_rgba(17,19,24,0.18)] hover:border-[#111318]/40 transition-colors"
              >
                <div className="flex items-center min-h-[34px]">
                  <OriginalBrandLogo name={co.name} size="md" />
                </div>
                <div className="pt-2 border-t border-[#F3F4F6] text-xs font-bold text-[#4B5563]">
                  {co.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14 sm:mt-16">
        <div className="rounded-[28px] bg-gradient-to-br from-[#13337D] via-[#0B183B] to-[#060912] text-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-28px_rgba(11,17,32,0.5)] border border-[#3B82F6]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 border-b border-white/12">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                Premier Academic Pedigree
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Graduates &amp; Builders From India&apos;s Top Institutions
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-medium text-white/70 max-w-md">
              Strong engineering and management fundamentals backed by verified alumni and builders
              across 6 premier campuses.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PREMIER_COLLEGES.map((col) => (
              <div
                key={col.name}
                className="group flex items-center gap-4 rounded-2xl border border-white/12 bg-white text-[#111318] p-4 sm:p-5 shadow-sm hover:border-[#2563EB] transition-all"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F8F8F9] border border-[#E5E7EB] p-2 shadow-inner">
                  <CollegeCrestSvg name={col.name} className="h-12 w-12" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                      {col.shortTag}
                    </span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-extrabold text-[#111318] leading-tight mt-0.5">
                    {col.name}
                  </h4>
                  <p className="text-xs font-bold text-[#111318]/80 mt-1">{col.degreeLine}</p>
                  <p className="text-[11px] font-medium text-[#6B7280] mt-0.5 leading-snug">
                    {col.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

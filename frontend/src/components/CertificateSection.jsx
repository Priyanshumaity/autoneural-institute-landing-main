'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_LOGO_URL, IAF_LOGO_URL, ISO_CERTIFIED_LOGO_URL } from '@/data/webinarData';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const CERTIFICATE_BENEFITS = [
  {
    title: 'LinkedIn & Resume Ready',
    desc: 'Add directly under Licenses & Certifications.',
    icon: Briefcase,
  },
  {
    title: 'Unique Verifiable ID',
    desc: 'Issued by AutoNeural Institute of Technology.',
    icon: ShieldCheck,
  },
  {
    title: 'Instant Digital Delivery',
    desc: 'Sent right after your live weekend session.',
    icon: BadgeCheck,
  },
];

export function CertificateSection({ config }) {
  return (
    <section
      id="certificate"
      className="scroll-mt-16 bg-white py-16 sm:py-22 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-gradient-to-br from-[#163A8C] via-[#0B193D] to-[#060912] p-3 sm:p-4 shadow-[0_28px_70px_-28px_rgba(11,25,61,0.55)] border-2 border-[#FBBF24]/50">
              <div className="relative overflow-hidden rounded-[20px] bg-white p-5 sm:p-8 border-2 border-[#F59E0B]/50">
                <div
                  className="pointer-events-none absolute top-3 left-3 h-7 w-7 border-t-[3px] border-l-[3px] border-[#F59E0B]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute top-3 right-3 h-7 w-7 border-t-[3px] border-r-[3px] border-[#2563EB]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 border-b-[3px] border-l-[3px] border-[#2563EB]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 border-b-[3px] border-r-[3px] border-[#F59E0B]"
                  aria-hidden="true"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,#FEF3C7_0%,transparent_45%)]"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
                    <img
                      src={BRAND_LOGO_URL}
                      alt="AutoNeural Institute of Technology"
                      className="h-11 sm:h-14 w-auto"
                    />
                    <div className="text-right">
                      <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                        VERIFIED CREDENTIAL
                      </div>
                      <div className="font-mono text-xs font-extrabold text-[#111318] tabular-nums">
                        ID: AN-CERT-2026-8421
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-2.5 py-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-900">
                      <Award className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                      Certificate of Completion
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B7280] pt-1">
                      This is proudly presented to
                    </p>

                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
                      Your Full Name Here
                    </div>
                    <div className="mx-auto h-[2px] w-44 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent" />

                    <p className="text-xs sm:text-sm font-medium text-[#334155] max-w-lg mx-auto leading-relaxed pt-1">
                      for completing the live{' '}
                      <strong className="font-extrabold text-[#0B1120]">
                        AI Tools, Design, Video, Data &amp; Automation
                      </strong>{' '}
                      workshop by AutoNeural Institute of Technology.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 items-end gap-3 pt-4 border-t border-[#E5E7EB]">
                    <div>
                      <div className="font-display italic text-base sm:text-lg font-extrabold text-[#111318]">
                        Amit Kumar Das
                      </div>
                      <div className="h-px w-full bg-[#111318]/25 my-1" />
                      <div className="text-[10px] font-extrabold text-[#111318]">
                        Industry Architect
                      </div>
                      <div className="text-[9px] font-semibold text-[#6B7280]">
                        Ex-Microsoft · JioMart OS
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FBBF24] to-[#D97706] text-[#0B1120] ring-4 ring-amber-100 shadow-md">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 flex-col items-center justify-center rounded-full border border-dashed border-[#0B1120]/50 text-center">
                          <BadgeCheck className="h-4 w-4 text-[#0B1120]" aria-hidden="true" />
                          <span className="text-[7px] font-extrabold uppercase tracking-wider leading-none mt-0.5">
                            VERIFIED
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-display italic text-base sm:text-lg font-extrabold text-[#111318]">
                        AutoNeural
                      </div>
                      <div className="h-px w-full bg-[#111318]/25 my-1" />
                      <div className="text-[10px] font-extrabold text-[#111318]">
                        Academic Board
                      </div>
                      <div className="text-[9px] font-semibold text-[#6B7280]">
                        AutoNeural Solutions Pvt Ltd
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 shadow-xs">
                <img
                  src={ISO_CERTIFIED_LOGO_URL}
                  alt="ISO 9001:2015 Certified Company"
                  className="h-12 w-12 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold text-[#0B1120] leading-tight">
                    ISO 9001:2015
                  </div>
                  <div className="text-[11px] font-bold text-[#475569] leading-snug">
                    Certified Quality Management
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 shadow-xs">
                <img
                  src={IAF_LOGO_URL}
                  alt="IAF International Accreditation Forum"
                  className="h-11 w-auto max-w-[68px] object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold text-[#0B1120] leading-tight">
                    IAF
                  </div>
                  <div className="text-[11px] font-bold text-[#475569] leading-snug">
                    International Accreditation Forum
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-amber-900">
                Official Industry Credential
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] leading-tight">
                Earn Your Verified{' '}
                <span className="highlight-marker-amber rounded-md px-1.5 text-[#0B1120]">
                  AutoNeural
                </span>{' '}
                Certificate
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-bold text-[#334155]">
                Included FREE with your ₹{config.offerPriceInr} weekend seat.
              </p>
            </div>

            <div className="space-y-3.5">
              {CERTIFICATE_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                const badgeStyles = [
                  'bg-[#2563EB] text-white',
                  'bg-amber-500 text-[#0B1120]',
                  'bg-emerald-600 text-white',
                ][idx % 3];
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#2563EB]/45 transition-colors"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs ${badgeStyles}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#111318]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-[#475569] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <HumanAvatarCluster
              variant="learners"
              size="sm"
              label="Built for Graduates, Working Professionals & Founders"
              sublabel="Verifiable credential delivered right after your weekend session"
            />

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/#hero-register"
                className="animate-cta-catchy inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] px-6 py-3.5 text-sm font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all"
              >
                <span className="relative z-10">Reserve Seat &amp; Certificate · ₹{config.offerPriceInr}</span>
                <ArrowRight className="relative z-10 h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Included free with seat
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

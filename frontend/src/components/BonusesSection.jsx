'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileCode2,
  LockOpen,
  MessageSquareCode,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { formatInrNumber } from '@/utils/webinarLogic';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const PERK_ICONS = [Award, Workflow, Compass, FileCode2, MessageSquareCode];

export function BonusesSection({ bonuses, config }) {
  const totalPerksValue = bonuses.length * 2000;
  const totalCombinedValue = config.originalPriceInr + totalPerksValue;

  return (
    <section
      id="bonuses"
      className="relative scroll-mt-16 bg-gradient-to-b from-[#0F2A6B] via-[#091533] to-[#050811] text-white py-16 sm:py-24 border-b border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[760px] rounded-full bg-[#2563EB]/16 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
            5 High-Value Practical Perks · Unlocked Free
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            Unlock{' '}
            <span className="text-[#93C5FD] underline decoration-[#2563EB] decoration-4 underline-offset-4">
              ₹{formatInrNumber(totalPerksValue)} Worth
            </span>{' '}
            of AI Perks — <span className="text-white">100% FREE</span>
          </h2>

          <p className="text-sm sm:text-base font-medium text-white/75 leading-relaxed max-w-2xl mx-auto">
            Register for your ₹{config.offerPriceInr} weekend seat today and unlock all 5
            ready-to-use AI playbooks, project templates, career roadmap, guided feedback, and your
            official certificate delivered directly to your inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bonuses.map((bonus, idx) => {
            const Icon = PERK_ICONS[idx % PERK_ICONS.length];
            const isFeaturedWide = bonuses.length === 5 && idx === 4;
            return (
              <article
                key={bonus.id}
                className={`group flex flex-col justify-between rounded-[24px] border border-white/12 bg-white text-[#111318] p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] hover:border-[#2563EB] transition-all ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111318] text-white shadow-xs group-hover:bg-[#2563EB] transition-colors">
                        <Icon className="h-5 w-5 text-[#93C5FD] group-hover:text-white transition-colors" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                          {bonus.code}
                        </span>
                        <div className="text-[11px] font-bold text-[#6B7280]">
                          {bonus.formatLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <span className="text-xs font-bold text-[#9CA3AF] line-through tabular-nums">
                        ₹2,000
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 text-[11px] font-extrabold text-[#2563EB]">
                        <LockOpen className="h-3 w-3" aria-hidden="true" />
                        FREE
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#111318] leading-snug">
                    {bonus.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#4B5563] leading-relaxed">
                    {bonus.description}
                  </p>

                  <ul
                    className={`mt-4 gap-2 ${
                      isFeaturedWide
                        ? 'grid grid-cols-1 sm:grid-cols-2'
                        : 'space-y-2'
                    }`}
                  >
                    {bonus.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 rounded-xl bg-[#F8F8F9] border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#111318]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {bonus.footnote && (
                  <p className="mt-4 pt-3 border-t border-[#F3F4F6] text-[11px] font-medium text-[#6B7280]">
                    {bonus.footnote}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[28px] border-[1.5px] border-[#60A5FA]/50 bg-gradient-to-r from-[#173B8F] via-[#0B1A40] to-[#060A14] p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_-24px_rgba(37,99,235,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Complete Weekend Value Stack
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Everything Worth ₹{formatInrNumber(totalCombinedValue)} — Yours Today for{' '}
                <span className="text-[#93C5FD]">
                  ₹{config.offerPriceInr} {config.gstLabel}
                </span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3.5">
                  <div className="text-[11px] font-bold text-white/65">Live 1-Day Cohort</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-white line-through decoration-[#2563EB] tabular-nums">
                    ₹{formatInrNumber(config.originalPriceInr)}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3.5">
                  <div className="text-[11px] font-bold text-white/65">5 Practical AI Perks</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-white line-through decoration-[#2563EB] tabular-nums">
                    ₹{formatInrNumber(totalPerksValue)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#2563EB]/20 border border-[#2563EB] p-3.5">
                  <div className="text-[11px] font-extrabold text-[#93C5FD]">You Pay Today</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                    ₹{config.offerPriceInr}{' '}
                    <span className="text-xs font-bold text-[#93C5FD]">{config.gstLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-stretch sm:items-end justify-center gap-3.5">
              <HumanAvatarCluster
                variant="mixed"
                size="sm"
                dark
                label="Templates & Reviews Built by AIT Mentors"
                sublabel="Instant email delivery after ₹9 seat booking"
              />
              <Link
                href="/#hero-register"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-[#2563EB] px-7 py-4 text-base font-extrabold text-white hover:bg-[#1D4ED8] transition-colors shadow-[0_14px_34px_-10px_rgba(37,99,235,0.65)]"
              >
                Unlock All 5 Perks + Seat · ₹{config.offerPriceInr}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <p className="text-xs font-semibold text-white/70 text-center sm:text-right">
                Instant Razorpay confirmation email &amp; Zoom invite
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

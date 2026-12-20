'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileCode2,
  LockOpen,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { formatInrNumber } from '@/utils/webinarLogic';
import { HumanAvatarCluster } from './HumanAvatarCluster';

const PERK_ICONS = [Workflow, Compass, Award, FileCode2];
const BONUS_WORTH = ['₹5,000', '₹3,000', '₹2,500', '₹2,000'];

export function BonusesSection({ bonuses, config }) {
  const totalPerksValue = 10500;
  const totalCombinedValue = config.originalPriceInr + totalPerksValue;

  return (
    <section
      id="bonuses"
      className="relative scroll-mt-16 bg-gradient-to-b from-[#0F2A6B] via-[#091533] to-[#050811] text-white py-16 sm:py-24 border-b border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[760px] rounded-full bg-[#F59E0B]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-block rounded-md bg-[#FBBF24]/20 border border-[#FBBF24]/50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FDE68A]">
            Fast-Action Bonuses Worth ₹{formatInrNumber(totalPerksValue)} · Unlocked Free Before Midnight
          </span>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            Register Today &amp; Unlock{' '}
            <span className="text-[#FBBF24] underline decoration-emerald-400 decoration-4 underline-offset-4">
              ₹{formatInrNumber(totalPerksValue)} in Bonuses
            </span>{' '}
            — <span className="text-emerald-400">100% FREE</span>
          </h2>

          <p className="text-sm sm:text-base font-medium text-blue-100/85 leading-relaxed max-w-2xl mx-auto">
            Book your ₹{config.offerPriceInr} weekend seat before midnight and keep every client
            playbook, 25 workflow blueprints, service pricing calculator, and your official AIT
            completion certificate at zero extra cost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bonuses.map((bonus, idx) => {
            const Icon = PERK_ICONS[idx % PERK_ICONS.length];
            const worthLabel = BONUS_WORTH[idx] || '₹2,500';
            const borderColors = [
              'border-t-[4px] border-t-[#F59E0B]',
              'border-t-[4px] border-t-[#10B981]',
              'border-t-[4px] border-t-[#3B82F6]',
            ][idx % 3];
            return (
              <article
                key={bonus.id}
                className={`group flex flex-col justify-between rounded-[24px] border border-white/15 bg-white text-[#111318] p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] hover:-translate-y-0.5 transition-all ${borderColors}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1120] to-[#1E3A8A] text-white shadow-xs">
                        <Icon className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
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
                      <span className="text-xs font-bold text-[#64748B] line-through tabular-nums">
                        {worthLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                        <LockOpen className="h-3 w-3" aria-hidden="true" />
                        FREE
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#111318] leading-snug">
                    {bonus.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#334155] leading-relaxed">
                    {bonus.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {bonus.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-xs font-bold text-[#0B1120]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {bonus.footnote && (
                  <p className="mt-4 pt-3 border-t border-[#F1F5F9] text-[11px] font-medium text-[#64748B]">
                    {bonus.footnote}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[28px] border-2 border-[#FBBF24]/60 bg-gradient-to-r from-[#173B8F] via-[#0B1A40] to-[#060A14] p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_-24px_rgba(245,158,11,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FDE68A]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Complete Weekend Value Stack
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Everything Worth ₹{formatInrNumber(totalCombinedValue)} — Yours Today for{' '}
                <span className="text-[#FBBF24]">
                  ₹{config.offerPriceInr} {config.gstLabel}
                </span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                  <div className="text-[11px] font-bold text-blue-100/80">3-Hr Live Workshop</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-white line-through decoration-[#F59E0B] tabular-nums">
                    ₹{formatInrNumber(config.originalPriceInr)}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                  <div className="text-[11px] font-bold text-blue-100/80">Fast-Action Bonuses</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-white line-through decoration-[#F59E0B] tabular-nums">
                    ₹{formatInrNumber(totalPerksValue)}
                  </div>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#FBBF24]/25 to-emerald-500/20 border-2 border-[#FBBF24] p-3.5">
                  <div className="text-[11px] font-extrabold text-[#FDE68A]">You Pay Today</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                    ₹{config.offerPriceInr}{' '}
                    <span className="text-xs font-bold text-[#FDE68A]">{config.gstLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-stretch sm:items-end justify-center gap-3.5">
              <HumanAvatarCluster
                variant="mixed"
                size="sm"
                dark
                label="Templates & Playbooks Built by AIT Mentors"
                sublabel="Instant email delivery after ₹9 seat booking"
              />
              <Link
                href="/#hero-register"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#EA580C] px-7 py-4 text-base font-extrabold text-[#0B1120] hover:brightness-105 transition-all shadow-[0_14px_34px_-10px_rgba(245,158,11,0.75)]"
              >
                Unlock All ₹10,500 Bonuses + Seat · ₹{config.offerPriceInr}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <p className="text-xs font-semibold text-amber-200/85 text-center sm:text-right">
                Instant Razorpay confirmation email &amp; Zoom invite
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

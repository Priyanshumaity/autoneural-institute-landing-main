'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, ChevronDown, Clock, Sparkles } from 'lucide-react';
import {
  AUTONEURAL_COMPANY_LOGO_URL,
  BRAND_LOGO_URL,
  FAQ_ITEMS,
  IAF_LOGO_URL,
  ISO_CERTIFIED_LOGO_URL,
} from '@/data/webinarData';

export function ScheduleFaqFooter({ config }) {
  const [openFaq, setOpenFaq] = useState(FAQ_ITEMS[0]?.id || '');

  return (
    <>
      <section className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block rounded-md bg-blue-100 border border-blue-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D4ED8]">
              Pick Your 1-Day Live Pass
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
              Choose Saturday OR Sunday for{' '}
              <span className="highlight-marker-amber rounded-md px-1.5 text-[#0B1120]">
                ₹{config.offerPriceInr}
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base font-bold text-[#334155]">
              1 live weekend slot + all ₹10,500 bonuses included.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                day: 'Saturday',
                dateLabel: config.saturdayDate,
                recommended: false,
                cardStyle: 'border-2 border-[#CBD5E1] bg-white hover:border-[#2563EB]',
                btnStyle: 'bg-[#0B1120] text-white hover:bg-[#2563EB]',
              },
              {
                day: 'Sunday',
                dateLabel: config.sundayDate,
                recommended: true,
                cardStyle: 'border-2 border-[#F59E0B] bg-gradient-to-b from-[#FFFBEB]/60 to-white shadow-[0_18px_40px_-24px_rgba(245,158,11,0.45)]',
                btnStyle: 'animate-cta-catchy bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] text-[#0B1120] border border-amber-300 hover:brightness-105',
              },
            ].map((slot) => (
              <div
                key={slot.day}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${slot.cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="inline-flex items-center gap-1.5 text-[#1D4ED8] uppercase tracking-wider">
                      {slot.recommended && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 text-[10px] text-white">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Most Popular
                        </span>
                      )}
                      1-Day Live Pass
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#0B1120] tabular-nums">
                      ₹{config.offerPriceInr} {config.gstLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0B1120]">
                    {slot.day} Cohort
                  </h3>
                  <div className="mt-3 space-y-2 text-sm font-semibold text-[#334155]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>{slot.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        {config.scheduleTime} · {config.durationLabel} ({config.meetingPlatform})
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/checkout?day=${slot.day}`}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition-all ${slot.btnStyle}`}
                >
                  <span className="relative z-10">
                    Reserve {slot.day} · ₹{config.offerPriceInr}
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-amber-900">
              Common Questions
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border-2 transition-colors ${
                    isOpen
                      ? 'border-[#2563EB] bg-gradient-to-r from-[#EFF6FF]/75 to-amber-50/40'
                      : 'border-[#E2E8F0] bg-white hover:border-[#93C5FD]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-extrabold text-[#0B1120]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#475569] transition-transform ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm font-medium text-[#334155] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-label="Certifications and Accreditations"
        className="bg-[#F8FAFC] py-10 border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#475569] mb-5">
            Certifications &amp; Accreditations
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <div className="flex w-full sm:w-auto items-center justify-center gap-3.5 rounded-2xl border-2 border-[#CBD5E1] bg-white px-6 py-4 shadow-xs">
              <img
                src={ISO_CERTIFIED_LOGO_URL}
                alt="ISO 9001:2015 Certified Company"
                className="h-14 w-14 object-contain shrink-0"
              />
              <div>
                <div className="font-display text-sm sm:text-base font-extrabold text-[#0B1120] leading-tight">
                  ISO 9001:2015 Certified
                </div>
                <div className="text-xs font-semibold text-[#475569]">
                  Quality Management Standard
                </div>
              </div>
            </div>

            <div className="flex w-full sm:w-auto items-center justify-center gap-3.5 rounded-2xl border-2 border-[#CBD5E1] bg-white px-6 py-4 shadow-xs">
              <img
                src={IAF_LOGO_URL}
                alt="IAF International Accreditation Forum"
                className="h-12 w-auto object-contain shrink-0"
              />
              <div>
                <div className="font-display text-sm sm:text-base font-extrabold text-[#0B1120] leading-tight">
                  IAF
                </div>
                <div className="text-xs font-semibold text-[#475569]">
                  International Accreditation Forum
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-[#0F2A6B] via-[#09142E] to-[#050811] text-white py-12 pb-24 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
            <div className="space-y-3.5 max-w-md">
              <div className="inline-block rounded-xl bg-white px-3.5 py-2 shadow-md">
                <img
                  src={BRAND_LOGO_URL}
                  alt="AutoNeural Institute of Technology"
                  className="h-11 sm:h-12 w-auto"
                />
              </div>
              <p className="text-xs text-blue-100/80 leading-relaxed">
                AutoNeural Institute of Technology · ISO 9001:2015 Certified. Outcomes depend on
                individual practice, tool access, and project scope; employment or income is not
                guaranteed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-blue-200 whitespace-nowrap">
                  An AutoNeural Company
                </span>
                <div className="flex items-center justify-center rounded-xl bg-white px-5 py-2.5 shadow-md">
                  <img
                    src={AUTONEURAL_COMPANY_LOGO_URL}
                    alt="AutoNeural"
                    className="h-11 w-auto object-contain"
                  />
                </div>
              </div>

              <Link
                href="/#hero-register"
                className="animate-cta-catchy inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] px-5 py-3.5 text-xs sm:text-sm font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all whitespace-nowrap shrink-0 sm:mt-4"
              >
                <span className="relative z-10">
                  Reserve Seat · ₹{config.offerPriceInr}
                </span>
                <ArrowRight className="relative z-10 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/70">
            <span>© 2026 AutoNeural Institute of Technology · An AutoNeural Company. All rights reserved.</span>
            <span>Razorpay Secured Checkout · Instant Email &amp; Workshop Invite</span>
          </div>
        </div>
      </footer>
    </>
  );
}

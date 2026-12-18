'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, ChevronDown, Clock } from 'lucide-react';
import { BRAND_LOGO_DARK_URL, FAQ_ITEMS } from '@/data/webinarData';

export function ScheduleFaqFooter({ config }) {
  const [openFaq, setOpenFaq] = useState(FAQ_ITEMS[0]?.id || '');

  return (
    <>
      <section className="bg-[#F8F8F9] py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              Pick Your 1-Day Pass
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318]">
              Choose Saturday OR Sunday for ₹{config.offerPriceInr}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5563]">
              Each ₹{config.offerPriceInr} seat grants live access to one full weekend day with
              instant email and WhatsApp joining instructions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { day: 'Saturday', dateLabel: config.saturdayDate },
              { day: 'Sunday', dateLabel: config.sundayDate },
            ].map((slot) => (
              <div
                key={slot.day}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-[#2563EB] transition-colors shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[#2563EB] uppercase tracking-wider">
                      1-Day Live Pass
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#111318] tabular-nums">
                      ₹{config.offerPriceInr} {config.gstLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#111318]">
                    {slot.day} Cohort
                  </h3>
                  <div className="mt-3 space-y-2 text-sm font-semibold text-[#4B5563]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>{slot.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>
                        {config.scheduleTime} · {config.durationLabel} ({config.meetingPlatform})
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/checkout?day=${slot.day}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111318] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#2563EB] transition-colors"
                >
                  Book {slot.day} Slot for ₹{config.offerPriceInr}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-[#2563EB] bg-[#EFF6FF]/30' : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#111318]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4B5563] transition-transform ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#4B5563] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-[#0F2A6B] via-[#09142E] to-[#050811] text-white py-12 pb-24 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/12">
            <div className="space-y-3 max-w-md">
              <img
                src={BRAND_LOGO_DARK_URL}
                alt="AutoNeural Institute of Technology"
                className="h-9 w-auto"
              />
              <p className="text-xs text-white/75 leading-relaxed">
                AutoNeural Institute of Technology (AutoNeural Solutions Pvt Ltd) · AI
                Productivity, Development &amp; Business Automation. Results depend on individual
                practice, tool access and project scope; employment or income is not guaranteed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#hero-register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Reserve Your ₹{config.offerPriceInr} Seat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <span>© 2026 AutoNeural Solutions Pvt Ltd. All rights reserved.</span>
            <span>Razorpay Secured Checkout · Instant Email &amp; Workshop Invite</span>
          </div>
        </div>
      </footer>
    </>
  );
}

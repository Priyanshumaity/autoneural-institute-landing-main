'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Pause,
  Play,
} from 'lucide-react';
import { OriginalBrandLogo } from './CompanyLogoMark';

const SHORT_COMPANY_LABEL = {
  'trainer-subhasish-halder': '15+ Yrs · Gen AI Leader',
  'trainer-amit-kumar-das': 'Ex-Microsoft · Jio',
  'trainer-priyabrata-saha': 'Ex-Deloitte · TCS',
  'trainer-devrat-dubey': 'Solytics · VIT',
  'trainer-sayak-moulic': 'IIT Kharagpur',
};

const AUTO_ADVANCE_MS = 4500;

export function MeetYourMentorsCarousel({ trainers, config }) {
  const defaultIdx = Math.max(
    0,
    trainers.findIndex((t) => t.id === 'trainer-amit-kumar-das')
  );
  const [activeIndex, setActiveIndex] = useState(defaultIdx);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const total = trainers.length;
  const isPaused = userPaused || hoverPaused;

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  if (!total) return null;

  const safeActive = ((activeIndex % total) + total) % total;
  const prevIdx = (safeActive - 1 + total) % total;
  const nextIdx = (safeActive + 1) % total;

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const visibleSlots = [
    { trainer: trainers[prevIdx], idx: prevIdx, position: 'left' },
    { trainer: trainers[safeActive], idx: safeActive, position: 'center' },
    { trainer: trainers[nextIdx], idx: nextIdx, position: 'right' },
  ];

  const activeTrainer = trainers[safeActive];

  return (
    <section
      id="mentors"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#070B14] via-[#0B1736] to-[#060912] text-white py-16 sm:py-24 border-b border-white/10"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[760px] rounded-full bg-[#2563EB]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#F59E0B]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3">
            <span className="hidden sm:block h-px w-10 bg-[#FBBF24]/60" aria-hidden="true" />
            <span className="rounded-md bg-[#FBBF24]/15 border border-[#FBBF24]/40 px-3 py-1 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#FDE68A]">
              Our Industry Mentors
            </span>
            <span className="hidden sm:block h-px w-10 bg-[#FBBF24]/60" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.05]">
            Learn. <span className="text-[#FBBF24]">Build.</span>{' '}
            <span className="text-[#38BDF8]">10x Faster.</span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-lg font-semibold text-blue-100/90 leading-relaxed">
            Live guidance from production engineers, AI architects &amp; founders from{' '}
            <strong className="text-white font-extrabold underline decoration-[#FBBF24] decoration-2 underline-offset-4">
              Microsoft, Jio, McKinsey, FYND, Deloitte, TCS &amp; IIT Kharagpur
            </strong>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row items-center justify-center gap-3">
          <div
            className="flex w-full lg:w-auto items-center justify-start lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Choose a mentor to focus"
          >
            {trainers.map((t, idx) => {
              const isSelected = idx === safeActive;
              const firstName = t.name.split(' ')[0];
              const companyTag = SHORT_COMPANY_LABEL[t.id] || t.primaryOrg;
              return (
                <button
                  key={`chip-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#0B1120] border-[#FDE68A] shadow-[0_12px_28px_-10px_rgba(245,158,11,0.75)]'
                      : 'bg-white/[0.07] text-blue-100 border-white/15 hover:border-[#38BDF8]/70 hover:bg-white/[0.12]'
                  }`}
                >
                  <span className="text-xs font-extrabold whitespace-nowrap">{firstName}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0B1120] text-[#FDE68A]'
                        : 'bg-black/35 text-cyan-200'
                    }`}
                  >
                    {companyTag}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? 'Resume auto-rotating mentors' : 'Pause auto-rotating mentors'}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-white/[0.08] px-3 py-2 text-xs font-bold text-cyan-100 hover:border-[#FBBF24] hover:text-white transition-colors cursor-pointer"
          >
            {userPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                Auto Play
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                Live Auto
              </>
            )}
          </button>
        </div>

        <div
          className="relative mt-8 sm:mt-10 flex items-center justify-center"
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Industry Mentors Carousel"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous mentor"
            className="z-20 shrink-0 mr-2 sm:mr-5 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#60A5FA]/40 bg-[#0B1120]/90 text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)] hover:border-white hover:bg-[#2563EB] active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch w-full max-w-6xl">
            {visibleSlots.map(({ trainer, idx, position }) => {
              const isCenter = position === 'center';
              return (
                <article
                  key={`${trainer.id}-${position}-${safeActive}`}
                  data-testid={isCenter ? 'active-mentor-card' : `side-mentor-card-${position}`}
                  className={`${
                    isCenter
                      ? 'flex animate-mentor-stage border-2 border-[#60A5FA] bg-white text-[#0B1120] shadow-[0_32px_80px_-20px_rgba(37,99,235,0.65)] lg:scale-[1.03] z-10'
                      : 'hidden lg:flex animate-mentor-side border border-white/15 bg-gradient-to-b from-white/[0.97] to-[#F8FAFC] text-[#0B1120] opacity-85 hover:opacity-100 hover:border-[#60A5FA]/70 lg:scale-[0.95]'
                  } flex-col justify-between rounded-[26px] p-5 sm:p-6 transition-all duration-300`}
                >
                  <div>
                    <div
                      className={`relative overflow-hidden rounded-[20px] pt-10 pb-5 px-4 flex flex-col items-center justify-center ${
                        isCenter
                          ? 'bg-gradient-to-br from-[#163A8C] via-[#0E245D] to-[#070B14]'
                          : 'bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/70 border border-[#BFDBFE]/60'
                      }`}
                    >
                      {isCenter && (
                        <div
                          className="pointer-events-none absolute inset-0 flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <div className="h-52 w-52 rounded-full border border-dashed border-[#60A5FA]/35 animate-[spin_20s_linear_infinite]" />
                        </div>
                      )}

                      <div
                        className={`absolute top-3 left-3 rounded-lg px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                          isCenter
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'bg-[#0B1120] text-white'
                        }`}
                      >
                        {trainer.yearsExperience}
                      </div>

                      <div className="relative z-10 mt-1 flex items-center justify-center">
                        {isCenter && (
                          <div
                            className="pointer-events-none absolute -inset-2 rounded-full bg-[conic-gradient(from_0deg,#2563EB,#93C5FD,#0B1120,#2563EB)] opacity-85 blur-[1px] animate-[spin_7s_linear_infinite]"
                            aria-hidden="true"
                          />
                        )}
                        <div
                          className={`relative rounded-full overflow-hidden border-[4px] shadow-xl bg-[#0B1120] ${
                            isCenter
                              ? 'h-36 w-36 sm:h-40 sm:w-40 border-white'
                              : 'h-32 w-32 border-white'
                          }`}
                        >
                          <img
                            src={trainer.imageUrl}
                            alt={trainer.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center scale-[1.15]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-2xl font-extrabold text-[#0B1120] tracking-tight leading-tight">
                          {trainer.name}
                        </h3>
                        <a
                          href={trainer.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${trainer.name} LinkedIn profile`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#0B1120]/15 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-extrabold text-[#0B1120] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors shrink-0"
                        >
                          in
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm font-extrabold text-[#2563EB] leading-snug">
                        {trainer.roleLine}
                      </p>

                      <div className="mt-3 h-[3px] w-12 rounded-full bg-[#0B1120]" aria-hidden="true" />

                      <p className="mt-3 text-sm font-bold text-[#1F2937] leading-relaxed">
                        {trainer.shortCardSummary}
                      </p>

                      {isCenter && (
                        <div className="mt-3.5 rounded-xl bg-gradient-to-r from-[#163A8C] to-[#0B1120] text-white p-3.5">
                          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                            <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            Key Career Impact
                          </div>
                          <p className="mt-1 text-xs font-semibold text-blue-50 leading-relaxed">
                            {trainer.keyAchievement}
                          </p>
                        </div>
                      )}

                      <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#475569] mb-2">
                          <Briefcase className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                          Verified Companies &amp; Alma Mater
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {trainer.affiliations.slice(0, isCenter ? 7 : 4).map((aff) => (
                            <div
                              key={`${trainer.id}-${aff.name}`}
                              className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 shadow-[0_2px_6px_-3px_rgba(11,17,32,0.12)]"
                              title={`${aff.name} (${aff.relationship}: ${aff.roleDetail})`}
                            >
                              <OriginalBrandLogo name={aff.name} size="xs" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] space-y-2.5">
                    {isCenter ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-[#475569]">
                            {trainer.featuredLabel}
                          </span>
                          <Link
                            href="/#hero-register"
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            Join Live · ₹{config.offerPriceInr}
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        {!isPaused && (
                          <div className="h-1 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                            <div
                              key={`progress-${safeActive}`}
                              className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] animate-mentor-progress"
                            />
                          </div>
                        )}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="w-full rounded-xl bg-[#0B1120] py-2.5 text-xs font-extrabold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                      >
                        Focus {trainer.name.split(' ')[0]}&apos;s Profile →
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next mentor"
            className="z-20 shrink-0 ml-2 sm:ml-5 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#60A5FA]/40 bg-[#0B1120]/90 text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)] hover:border-white hover:bg-[#2563EB] active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2" aria-label="Mentor slide indicators">
            {trainers.map((t, idx) => {
              const active = idx === safeActive;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Show ${t.name}`}
                  aria-pressed={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-10 bg-[#60A5FA]' : 'w-2.5 bg-white/25 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-xs sm:text-sm font-extrabold text-blue-200/80 tabular-nums" aria-live="polite">
            Mentor {safeActive + 1} of {total}:{' '}
            <span className="text-white">{activeTrainer.name}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

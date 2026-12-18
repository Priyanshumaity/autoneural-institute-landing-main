'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BonusesSection } from './BonusesSection';
import { CertificateSection } from './CertificateSection';
import { CompanyFlexWall } from './CompanyFlexWall';
import { HeroSection } from './HeroSection';
import { MeetYourMentorsCarousel } from './MeetYourMentorsCarousel';
import { Navbar } from './Navbar';
import { OpportunityAndCurriculumSection } from './OpportunityAndCurriculumSection';
import { RealClientProjectSection } from './RealClientProjectSection';
import { ScheduleFaqFooter } from './ScheduleFaqFooter';
import { WeekendTransformationSection } from './WeekendTransformationSection';

export function LandingClient({
  initialConfig,
  initialTrainers,
  initialBonuses,
  initialServerTimeIso,
}) {
  const [config, setConfig] = useState(initialConfig);
  const [trainers, setTrainers] = useState(initialTrainers);
  const [bonuses, setBonuses] = useState(initialBonuses);
  const parsedServerMs = Date.parse(initialServerTimeIso);
  const initialNowMs = Number.isNaN(parsedServerMs) ? 1766000000000 : parsedServerMs;
  const [serverOffsetMs, setServerOffsetMs] = useState(0);

  useEffect(() => {
    let active = true;
    const initialParsed = Date.parse(initialServerTimeIso);
    if (!Number.isNaN(initialParsed)) {
      setServerOffsetMs(initialParsed - Date.now());
    }

    fetch('/api/public/bootstrap', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.webinarConfig) setConfig(data.webinarConfig);
        if (Array.isArray(data.trainers)) setTrainers(data.trainers);
        if (Array.isArray(data.bonuses)) setBonuses(data.bonuses);
        if (data.serverTimeIso) {
          const parsed = Date.parse(data.serverTimeIso);
          if (!Number.isNaN(parsed)) setServerOffsetMs(parsed - Date.now());
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialServerTimeIso]);

  return (
    <div className="min-h-screen bg-white text-[#0B1120]">
      <Navbar config={config} />

      <main>
        <HeroSection
          config={config}
          initialNowMs={initialNowMs}
          serverOffsetMs={serverOffsetMs}
        />
        <MeetYourMentorsCarousel trainers={trainers} config={config} />
        <CompanyFlexWall />
        <WeekendTransformationSection config={config} />
        <OpportunityAndCurriculumSection config={config} />
        <RealClientProjectSection config={config} />
        <CertificateSection config={config} />
        <BonusesSection bonuses={bonuses} config={config} />
        <ScheduleFaqFooter config={config} />
      </main>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E2E8F0] bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(11,17,32,0.18)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
              1-Day Pass + ₹10K Perks
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-lg font-extrabold text-[#0B1120] tabular-nums">
                ₹{config.offerPriceInr}
              </span>
              <span className="text-xs font-bold text-[#64748B] line-through tabular-nums">
                ₹{config.originalPriceInr}
              </span>
            </div>
          </div>
          <Link
            href="/#hero-register"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-colors"
          >
            Reserve ₹{config.offerPriceInr} Seat
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { computeCountdown } from '@/utils/webinarLogic';

export function CountdownTimer({
  deadlineIso,
  initialNowMs,
  serverOffsetMs = 0,
  compact = false,
  dark = false,
  onExpire,
}) {
  const fallbackSeedMs = Date.parse(deadlineIso) - 24 * 60 * 60 * 1000;
  const [nowMs, setNowMs] = useState(
    typeof initialNowMs === 'number' && !Number.isNaN(initialNowMs)
      ? initialNowMs
      : fallbackSeedMs
  );

  useEffect(() => {
    setNowMs(Date.now() + serverOffsetMs);
    const id = window.setInterval(() => {
      setNowMs(Date.now() + serverOffsetMs);
    }, 1000);
    return () => window.clearInterval(id);
  }, [serverOffsetMs]);

  const state = computeCountdown(deadlineIso, nowMs);

  useEffect(() => {
    if (state.isExpired && onExpire) {
      onExpire();
    }
  }, [state.isExpired, onExpire]);

  const pad = (n) => String(n).padStart(2, '0');

  if (state.isExpired) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg border border-[#2563EB]/30 bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#2563EB]">
        Offer Window Closed
      </div>
    );
  }

  const units = [
    { label: 'Days', value: pad(state.days) },
    { label: 'Hrs', value: pad(state.hours) },
    { label: 'Min', value: pad(state.minutes) },
    { label: 'Sec', value: pad(state.seconds) },
  ];

  return (
    <div
      className="inline-flex items-center gap-1.5 sm:gap-2"
      aria-label="Offer countdown timer"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-1.5">
          <div
            className={`flex flex-col items-center justify-center rounded-lg border ${
              dark
                ? 'border-[#60A5FA]/25 bg-[#09142E]/85 text-white shadow-inner'
                : 'border-[#0B1120]/12 bg-gradient-to-b from-[#13285B] to-[#090F1E] text-white'
            } ${compact ? 'min-w-[44px] px-2 py-1.5' : 'min-w-[56px] px-3 py-2'}`}
          >
            <span
              suppressHydrationWarning
              className={`font-mono font-bold tabular-nums leading-none ${
                compact ? 'text-sm' : 'text-lg sm:text-xl'
              }`}
            >
              {u.value}
            </span>
            <span className="mt-1 text-[9px] font-sans font-bold uppercase tracking-wider text-blue-200/75">
              {u.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-mono font-bold text-[#60A5FA]" aria-hidden="true">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { COHORT_HUMAN_AVATARS, TRAINER_PORTRAITS } from '@/data/webinarData';

const LEARNER_AVATARS = [
  { src: COHORT_HUMAN_AVATARS[0].imageUrl, alt: COHORT_HUMAN_AVATARS[0].name, initials: 'PS' },
  { src: COHORT_HUMAN_AVATARS[1].imageUrl, alt: COHORT_HUMAN_AVATARS[1].name, initials: 'RM' },
  { src: COHORT_HUMAN_AVATARS[2].imageUrl, alt: COHORT_HUMAN_AVATARS[2].name, initials: 'AK' },
  { src: COHORT_HUMAN_AVATARS[3].imageUrl, alt: COHORT_HUMAN_AVATARS[3].name, initials: 'KV' },
];

const MENTOR_AVATARS = [
  { src: TRAINER_PORTRAITS.amit, alt: 'Amit Kumar Das', initials: 'AD' },
  { src: TRAINER_PORTRAITS.subhasish, alt: 'Subhasish Halder', initials: 'SH' },
  { src: TRAINER_PORTRAITS.priyabrata, alt: 'Priyabrata Saha', initials: 'PS' },
  { src: TRAINER_PORTRAITS.devrat, alt: 'Devrat Dubey', initials: 'DD' },
  { src: TRAINER_PORTRAITS.sayak, alt: 'Sayak Moulic', initials: 'SM' },
];

const MIXED_AVATARS = [
  MENTOR_AVATARS[0],
  LEARNER_AVATARS[0],
  MENTOR_AVATARS[1],
  LEARNER_AVATARS[1],
  MENTOR_AVATARS[2],
  LEARNER_AVATARS[2],
];

export function HumanAvatarCluster({
  variant = 'mixed',
  size = 'sm',
  dark = false,
  label,
  sublabel,
}) {
  const [failedSrcs, setFailedSrcs] = useState({});
  const avatars =
    variant === 'learners'
      ? LEARNER_AVATARS
      : variant === 'mentors'
        ? MENTOR_AVATARS
        : MIXED_AVATARS;

  const sizeClass =
    size === 'xs'
      ? 'h-7 w-7'
      : size === 'md'
        ? 'h-10 w-10'
        : 'h-8 w-8 sm:h-9 sm:w-9';

  const overlapClass = size === 'xs' ? '-space-x-2' : '-space-x-2.5';
  const ringClass = dark ? 'ring-2 ring-[#0B193D]' : 'ring-2 ring-white';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={`flex items-center ${overlapClass}`}>
        {avatars.map((item) => {
          const hasFailed = Boolean(failedSrcs[item.src]);
          return (
            <div
              key={`${variant}-${item.alt}`}
              title={item.alt}
              className={`relative ${sizeClass} rounded-full overflow-hidden ${ringClass} bg-gradient-to-br from-[#2563EB] to-[#0B1120] shrink-0 shadow-sm`}
            >
              {!hasFailed ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSrcs((prev) => ({ ...prev, [item.src]: true }))
                  }
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-[10px] font-extrabold text-white">
                  {item.initials}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {(label || sublabel) && (
        <div className="min-w-0 leading-tight">
          {label && (
            <div
              className={`text-xs font-extrabold ${
                dark ? 'text-white' : 'text-[#0B1120]'
              }`}
            >
              {label}
            </div>
          )}
          {sublabel && (
            <div
              className={`text-[11px] font-semibold ${
                dark ? 'text-blue-200/85' : 'text-[#475569]'
              }`}
            >
              {sublabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

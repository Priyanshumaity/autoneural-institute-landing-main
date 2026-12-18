'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CrazySeatButton({
  href,
  onClick,
  disabled = false,
  priceInr = 9,
  label,
  sublabel,
  size = 'lg',
  fullWidth = false,
  variant = 'blue',
}) {
  const displayLabel = label || `Secure My Seat for ₹${priceInr}`;

  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2.5 text-sm rounded-lg'
      : size === 'md'
        ? 'px-6 py-3.5 text-sm sm:text-base rounded-xl'
        : 'px-7 py-4 text-base sm:text-[17px] rounded-xl';

  const colorClass =
    variant === 'obsidian'
      ? 'bg-gradient-to-r from-[#0F2A6B] to-[#070B14] text-white hover:from-[#1D4ED8] hover:to-[#0B1120] border border-white/15 shadow-sm'
      : 'bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A] text-white hover:from-[#3B82F6] hover:to-[#1D4ED8] border border-[#60A5FA]/35 shadow-[0_14px_34px_-8px_rgba(37,99,235,0.65)]';

  const baseClass = `group inline-flex items-center justify-center gap-2.5 font-display font-extrabold tracking-tight transition-all duration-150 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
    disabled ? '' : 'animate-cta-shake'
  } ${sizeClass} ${colorClass} ${fullWidth ? 'w-full' : ''}`;

  const content = (
    <>
      <span className="flex flex-col items-start text-left leading-tight">
        <span>{displayLabel}</span>
        {sublabel && (
          <span className="text-[11px] font-sans font-semibold text-blue-100/90 mt-0.5">
            {sublabel}
          </span>
        )}
      </span>
      <ArrowRight
        className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={baseClass}>
      {content}
    </button>
  );
}

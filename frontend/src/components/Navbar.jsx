'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, LogIn, Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '@/data/webinarData';

export function Navbar({ config }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'AI Tools', href: '/#tools-covered' },
    { label: 'Mentors', href: '/#mentors' },
    { label: 'Client Projects', href: '/#client-projects' },
    { label: 'Certificate', href: '/#certificate' },
    { label: 'Bonuses', href: '/#bonuses' },
    { label: 'FAQ', href: '/#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-6 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
          aria-label="AutoNeural Institute of Technology Home"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="AutoNeural Institute of Technology"
            className="h-10 sm:h-11 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0" aria-label="Main navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-bold text-[#334155] hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#F59E0B] decoration-2 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/student"
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs sm:text-[13px] font-bold text-[#0B1120] hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
          >
            <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>LMS Login</span>
          </Link>
          <Link
            href="/checkout"
            className="animate-cta-catchy inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] px-4 py-2 text-xs sm:text-[13px] font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all"
          >
            <span className="relative z-10">Reserve Seat · ₹{config.offerPriceInr}</span>
            <ArrowRight className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#0B1120] hover:bg-[#EFF6FF]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-bold text-[#0B1120] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-3 text-center text-sm font-extrabold text-white"
            >
              <span>Reserve My Seat · ₹{config.offerPriceInr}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/student"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0B1120] hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Already Paid? LMS Login</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

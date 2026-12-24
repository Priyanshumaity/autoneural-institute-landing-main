'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  LogIn,
  MailCheck,
  Receipt,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import { BRAND_LOGO_URL } from '@/data/webinarData';

export function ConfirmationClient() {
  const { lastVerifiedPayment } = useAppSession();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (!lastVerifiedPayment) {
    return (
      <div className="min-h-screen bg-[#F8F8F9] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E5E7EB] bg-white p-8 text-center space-y-5 shadow-sm">
          <img
            src={BRAND_LOGO_URL}
            alt="AutoNeural Institute of Technology"
            className="h-9 w-auto mx-auto"
          />
          <h1 className="font-display text-2xl font-extrabold text-[#111318]">
            Already Completed Your Payment?
          </h1>
          <p className="text-sm text-[#4B5563]">
            Check your inbox for your confirmation email and Zoom joining instructions, or reserve a
            new seat below.
          </p>
          <div className="flex flex-col gap-2.5">
            <Link
              href="/student"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login to Student LMS
            </Link>
            <Link
              href="/checkout"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-bold text-[#111318] hover:bg-[#F8F8F9] transition-colors"
            >
              Reserve a Workshop Seat
            </Link>
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-xl border border-transparent px-5 py-2.5 text-sm font-semibold text-[#4B5563] hover:text-[#111318]"
            >
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { registration, receiptNumber, confirmationEmail } = lastVerifiedPayment;

  return (
    <div className="min-h-screen bg-[#F8F8F9] text-[#111318] py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl bg-[#111318] text-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Payment Verified &amp; Seat Locked
            </div>
            <span className="font-mono text-xs font-bold text-white/75">
              {receiptNumber}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            You&apos;re In, {registration.fullName}!
          </h1>
          <p className="mt-2 text-sm sm:text-base text-white/80">
            Your confirmation email and calendar joining details have been dispatched to{' '}
            <strong className="text-white">{registration.email}</strong>.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/student"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-4 font-display text-base font-extrabold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login to Student LMS
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-display text-base font-bold text-white hover:bg-white/10 transition-colors"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              Back to Masterclass Overview
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Receipt className="h-4 w-4" aria-hidden="true" />
              Verified Payment Receipt
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">Booking Code</dt>
                <dd className="font-mono font-bold text-[#111318]">
                  {registration.registrationCode}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">Razorpay Payment ID</dt>
                <dd className="font-mono font-bold text-[#111318]">
                  {registration.razorpayPaymentId}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">Amount Paid</dt>
                <dd className="font-bold text-[#111318]">₹{registration.amountInr} INR</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Your Reserved Class Slot
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">Workshop Day</dt>
                <dd className="font-bold text-[#111318]">
                  {confirmationEmail.sessionDay} ({confirmationEmail.sessionDateLabel})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">Start Time</dt>
                <dd className="font-bold text-[#111318]">{confirmationEmail.sessionTimeLabel}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">LMS Login ID</dt>
                <dd className="font-mono font-bold text-[#2563EB] truncate max-w-[200px]">
                  {registration.email}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B7280]">LMS Password</dt>
                <dd className="text-xs font-bold text-[#111318]">
                  Password set at checkout (or {registration.registrationCode})
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-xs">
          <div className="border-b border-[#E5E7EB] bg-[#F8F8F9] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111318]">
              <MailCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Confirmation Email Dispatched
            </div>
            <span className="rounded-full bg-[#EFF6FF] border border-[#2563EB]/25 px-3 py-0.5 text-xs font-bold text-[#2563EB]">
              Sent to {confirmationEmail.toEmail}
            </span>
          </div>

          <div className="p-6 space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4B5563] pb-4 border-b border-[#F3F4F6]">
              <div>
                <strong className="text-[#111318]">From:</strong> {confirmationEmail.fromEmail}
              </div>
              <div>
                <strong className="text-[#111318]">To:</strong> {confirmationEmail.toEmail}
              </div>
              <div className="sm:col-span-2">
                <strong className="text-[#111318]">Subject:</strong> {confirmationEmail.subject}
              </div>
            </div>

            <div className="space-y-2.5 text-[#374151] leading-relaxed">
              {confirmationEmail.previewLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

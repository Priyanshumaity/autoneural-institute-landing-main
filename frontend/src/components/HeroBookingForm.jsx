'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import {
  AGE_GROUPS,
  PARTICIPANT_STATUSES,
  formatInrNumber,
  validateRegistrationInput,
} from '@/utils/webinarLogic';

export function HeroBookingForm({ config }) {
  const router = useRouter();
  const { setPortalToken, setLastVerifiedPayment } = useAppSession();

  const [selectedSessionDay, setSelectedSessionDay] = useState('Sunday');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [portalPassword, setPortalPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ageGroup, setAgeGroup] = useState('21-25');
  const [currentStatus, setCurrentStatus] = useState('IT / Software');
  const [consentAccepted, setConsentAccepted] = useState(true);

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [pendingOrder, setPendingOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [failedOrderState, setFailedOrderState] = useState(null);

  const isClosed = config.offerStatus !== 'active';

  async function handleCreateOrder(e) {
    e.preventDefault();
    setFormError(null);
    setFailedOrderState(null);

    const payload = {
      fullName,
      email,
      mobile,
      portalPassword,
      ageGroup,
      currentStatus,
      selectedSessionDay,
      consentAccepted,
    };

    const validation = validateRegistrationInput(payload);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setFormError('Please review the highlighted fields to lock your seat.');
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const resp = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (!resp.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setFormError(data.error || 'Could not initiate payment order.');
        return;
      }
      setPendingOrder(data);
    } catch {
      setFormError('Network error while connecting to Razorpay order server.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAuthorizeSandboxPayment() {
    if (!pendingOrder) return;
    setVerifyingPayment(true);
    setFormError(null);

    try {
      const authRes = await fetch('/api/payments/test-authorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: pendingOrder.registrationId,
          orderId: pendingOrder.orderId,
        }),
      });
      const authData = await authRes.json();
      if (!authRes.ok) {
        throw new Error(authData.error || 'Payment authorization failed.');
      }

      const verifyRes = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: pendingOrder.registrationId,
          razorpayOrderId: authData.razorpayOrderId,
          razorpayPaymentId: authData.razorpayPaymentId,
          razorpaySignature: authData.razorpaySignature,
        }),
      });
      const verified = await verifyRes.json();
      if (!verifyRes.ok || !verified.verified) {
        throw new Error(verified.error || 'Signature verification failed.');
      }

      setPortalToken(verified.portalToken);
      setLastVerifiedPayment(verified);
      setPendingOrder(null);
      router.push('/confirmation');
    } catch (err) {
      setFailedOrderState({
        registrationId: pendingOrder.registrationId,
        message: err instanceof Error ? err.message : 'Payment could not be verified.',
      });
      setPendingOrder(null);
    } finally {
      setVerifyingPayment(false);
    }
  }

  async function handleCancelPaymentModal() {
    if (!pendingOrder) return;
    const regId = pendingOrder.registrationId;
    setPendingOrder(null);
    await fetch('/api/payments/mark-failed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        registrationId: regId,
        reason: 'Payment cancelled in Razorpay modal.',
      }),
    }).catch(() => {});
    setFailedOrderState({
      registrationId: regId,
      message: 'Payment was cancelled before completion. Retry anytime below.',
    });
  }

  async function handleRetryOrder() {
    if (!failedOrderState) return;
    setSubmitting(true);
    setFormError(null);
    try {
      const resp = await fetch('/api/payments/retry-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registrationId: failedOrderState.registrationId }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setFormError(data.error || 'Could not retry payment.');
        return;
      }
      setFailedOrderState(null);
      setPendingOrder(data);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div
        id="hero-register"
        className="relative scroll-mt-20 rounded-2xl border border-[#CBD5E1] bg-white shadow-[0_24px_60px_-24px_rgba(11,17,32,0.22)] overflow-hidden"
      >
        <span
          className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#2563EB] z-10"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-[#2563EB] z-10"
          aria-hidden="true"
        />

        <div className="bg-gradient-to-r from-[#0B1120] via-[#173B8F] to-[#0B1120] px-5 py-4 text-white border-b-2 border-[#F59E0B]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FDE68A]">
                Instant ₹9 Seat + ₹10,500 Bonuses
              </p>
              <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
                Book Your ₹{config.offerPriceInr} AI Workshop Pass
              </h2>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[11px] font-semibold text-blue-200 line-through tabular-nums">
                ₹{formatInrNumber(config.originalPriceInr)}
              </div>
              <div className="font-display text-xl font-extrabold text-[#FDE68A] tabular-nums leading-none">
                ₹{config.offerPriceInr}{' '}
                <span className="text-[11px] font-bold text-white">{config.gstLabel}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {isClosed ? (
            <div className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-4 text-center space-y-1.5">
              <p className="font-display text-sm font-bold text-[#2563EB]">
                Registrations Currently Closed
              </p>
              <p className="text-xs text-[#475569]">{config.expiredMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleCreateOrder} noValidate className="space-y-3.5">
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {failedOrderState && (
                <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 space-y-2">
                  <p className="text-xs font-semibold text-[#0B1120]">
                    {failedOrderState.message}
                  </p>
                  <button
                    type="button"
                    onClick={handleRetryOrder}
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry Razorpay Payment
                  </button>
                </div>
              )}

              <div>
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                  Choose Your Live Slot · {config.scheduleTime} ({config.durationLabel})
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { day: 'Saturday', date: config.saturdayDate },
                    { day: 'Sunday', date: config.sundayDate },
                  ].map((opt) => {
                    const active = selectedSessionDay === opt.day;
                    return (
                      <button
                        key={opt.day}
                        type="button"
                        onClick={() => setSelectedSessionDay(opt.day)}
                        aria-pressed={active}
                        className={`rounded-xl border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#2563EB] bg-gradient-to-br from-[#EFF6FF] to-emerald-50/70 text-[#0B1120]'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display text-xs font-extrabold text-[#0B1120]">
                            {opt.day}
                          </span>
                          {active ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                          ) : (
                            <Calendar className="h-3.5 w-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-[#334155] truncate">
                          {opt.date}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="hero-fullName"
                  className="block text-xs font-bold text-[#0B1120] mb-1"
                >
                  Full Name <span className="text-[#2563EB]">*</span>
                </label>
                <input
                  id="hero-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border px-3 py-2 text-sm font-medium text-[#0B1120] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                    errors.fullName
                      ? 'border-rose-500 bg-rose-50/50'
                      : 'border-[#CBD5E1] bg-white focus:border-[#2563EB]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hero-email"
                  className="block text-xs font-bold text-[#0B1120] mb-1"
                >
                  Email Address <span className="text-[#2563EB]">*</span>
                </label>
                <input
                  id="hero-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border px-3 py-2 text-sm font-medium text-[#0B1120] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                    errors.email
                      ? 'border-rose-500 bg-rose-50/50'
                      : 'border-[#CBD5E1] bg-white focus:border-[#2563EB]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-700">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="hero-mobile"
                    className="block text-xs font-bold text-[#0B1120] mb-1"
                  >
                    WhatsApp Number <span className="text-[#2563EB]">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-l-xl border border-r-0 border-[#CBD5E1] bg-[#F8FAFC] px-2.5 text-xs font-bold text-[#0B1120]">
                      +91
                    </span>
                    <input
                      id="hero-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="98765 43210"
                      className={`w-full rounded-r-xl border px-3 py-2 text-sm font-medium text-[#0B1120] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.mobile
                          ? 'border-rose-500 bg-rose-50/50'
                          : 'border-[#CBD5E1] bg-white focus:border-[#2563EB]'
                      }`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-700">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hero-password"
                    className="block text-xs font-bold text-[#0B1120] mb-1"
                  >
                    Access Password <span className="text-[#2563EB]">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound
                      className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={portalPassword}
                      onChange={(e) => setPortalPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className={`w-full rounded-xl border pl-8 pr-8 py-2 text-sm font-medium text-[#0B1120] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.portalPassword
                          ? 'border-rose-500 bg-rose-50/50'
                          : 'border-[#CBD5E1] bg-white focus:border-[#2563EB]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1120] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  {errors.portalPassword && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-700">
                      {errors.portalPassword}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="hero-age"
                    className="block text-xs font-bold text-[#0B1120] mb-1"
                  >
                    Age Group <span className="text-[#2563EB]">*</span>
                  </label>
                  <select
                    id="hero-age"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs sm:text-sm font-medium text-[#0B1120] focus:border-[#2563EB] focus:outline-none"
                  >
                    {AGE_GROUPS.map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-profession"
                    className="block text-xs font-bold text-[#0B1120] mb-1"
                  >
                    Profession <span className="text-[#2563EB]">*</span>
                  </label>
                  <select
                    id="hero-profession"
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs sm:text-sm font-medium text-[#0B1120] focus:border-[#2563EB] focus:outline-none"
                  >
                    {PARTICIPANT_STATUSES.map((prof) => (
                      <option key={prof} value={prof}>
                        {prof}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="flex items-start gap-2 pt-0.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-[#CBD5E1] accent-[#2563EB]"
                />
                <span className="text-[11px] font-medium text-[#334155] leading-snug">
                  Send my Zoom link, ₹10,500 AI bonus pack &amp; booking confirmation to the email
                  and WhatsApp above.
                </span>
              </label>
              {errors.consentAccepted && (
                <p className="text-[11px] font-semibold text-rose-700">
                  {errors.consentAccepted}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="animate-cta-catchy w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#EA580C] px-5 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#0B1120] border border-amber-300 hover:brightness-105 transition-all disabled:opacity-60 cursor-pointer"
              >
                <span className="relative z-10">
                  {submitting
                    ? 'Preparing Checkout...'
                    : `Reserve Seat · ₹${config.offerPriceInr} Only`}
                </span>
                <ArrowRight className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#475569]">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3 text-[#0B1120]" aria-hidden="true" />
                  Razorpay Secured
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Instant Email &amp; Calendar Invite
                </span>
              </div>
            </form>
          )}
        </div>
      </div>

      {pendingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-razorpay-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/70 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E2E8F0]">
            <div className="bg-[#0B1120] px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Razorpay Secured Checkout
                </p>
                <h3
                  id="hero-razorpay-modal-title"
                  className="font-display text-base font-extrabold"
                >
                  AutoNeural Institute of Technology
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCancelPaymentModal}
                aria-label="Cancel Razorpay checkout"
                className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                <div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    Order {pendingOrder.orderId}
                  </div>
                  <div className="text-sm font-bold text-[#0B1120]">
                    {pendingOrder.prefill.name} · {selectedSessionDay} Pass
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl font-extrabold text-[#0B1120] tabular-nums">
                    ₹{pendingOrder.amountInr}
                  </div>
                  <div className="text-[11px] font-semibold text-[#2563EB]">One-time</div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Choose Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0B1120]'
                        : 'border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    <Smartphone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    UPI / QR (GPay, PhonePe)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0B1120]'
                        : 'border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Debit / Credit Card
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-[#475569]">
                Server-side HMAC-SHA256 verification runs immediately on authorization via Django,
                followed by confirmation email delivery and instant workshop seat lock.
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleAuthorizeSandboxPayment}
                  disabled={verifyingPayment}
                  className="w-full rounded-xl bg-[#2563EB] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {verifyingPayment
                    ? 'Verifying Signature & Sending Confirmation Mail...'
                    : `Complete Payment · ₹${pendingOrder.amountInr}`}
                </button>
                <button
                  type="button"
                  onClick={handleCancelPaymentModal}
                  disabled={verifyingPayment}
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-xs font-bold text-[#475569] hover:text-[#0B1120] cursor-pointer"
                >
                  Cancel Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

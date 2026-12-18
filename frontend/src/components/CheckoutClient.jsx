'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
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
import { BRAND_LOGO_DARK_URL } from '@/data/webinarData';
import {
  AGE_GROUPS,
  PARTICIPANT_STATUSES,
  formatInrNumber,
  validateRegistrationInput,
} from '@/utils/webinarLogic';

export function CheckoutClient({ initialConfig }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setPortalToken, setLastVerifiedPayment } = useAppSession();

  const [config, setConfig] = useState(initialConfig);
  const [secondsLeft, setSecondsLeft] = useState(4 * 60 + 59);

  const initialDayParam = searchParams.get('day');
  const defaultDay =
    initialDayParam === 'Saturday' || initialDayParam === 'Sunday'
      ? initialDayParam
      : 'Sunday';

  const [selectedSessionDay, setSelectedSessionDay] = useState(defaultDay);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [portalPassword, setPortalPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ageGroup, setAgeGroup] = useState('18-20');
  const [currentStatus, setCurrentStatus] = useState('IT / Software');
  const [consentAccepted, setConsentAccepted] = useState(true);

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [pendingOrder, setPendingOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [failedOrderState, setFailedOrderState] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    fetch('/api/public/bootstrap', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.webinarConfig) setConfig(data.webinarConfig);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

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
      setFormError('Please fix the highlighted fields before continuing to Razorpay.');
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
      message: 'Payment was cancelled before completion. You can retry instantly below.',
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

  const isClosed = config.offerStatus !== 'active';

  return (
    <div className="min-h-screen bg-white text-[#111318] flex flex-col">
      <div className="bg-[#111318] text-white py-3.5 px-4 text-center border-b border-white/10">
        <p className="font-display text-xs sm:text-sm md:text-base font-extrabold tracking-wide uppercase">
          CONGRATS!{' '}
          <span className="text-[#93C5FD]">
            CREATE YOUR LMS LOGIN &amp; JOIN AI PRODUCTIVITY, DEVELOPMENT &amp; BUSINESS AUTOMATION
          </span>
        </p>
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 pt-5 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4B5563] hover:text-[#111318] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Workshop Overview
        </Link>
      </div>

      <main className="mx-auto w-full max-w-xl px-4 pt-6 pb-16 flex-1">
        <div className="text-center space-y-3">
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111318]">
            Simply Pay{' '}
            <span className="text-[#2563EB]/70 line-through decoration-2 tabular-nums">
              ₹{formatInrNumber(config.originalPriceInr)}
            </span>{' '}
            <span className="text-[#2563EB] tabular-nums">
              ₹{config.offerPriceInr} {config.gstLabel}
            </span>{' '}
            and Get Started
          </h1>

          <p className="text-sm sm:text-base font-bold text-[#111318]">
            Time is running out. Reserve your seat now!
          </p>

          <div className="flex justify-center pt-1">
            <div
              className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-6 py-2.5 font-mono text-2xl sm:text-[26px] font-extrabold tracking-[0.14em] text-white tabular-nums shadow-sm"
              aria-label="Seat reservation timer"
            >
              {mm}:{ss}
            </div>
          </div>
        </div>

        <div className="mt-7 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_24px_56px_-22px_rgba(17,19,24,0.2)]">
          <div className="bg-[#111318] px-6 py-6 text-center text-white space-y-3">
            <div className="flex justify-center">
              <img
                src={BRAND_LOGO_DARK_URL}
                alt="AutoNeural Institute of Technology"
                className="h-9 w-auto"
              />
            </div>
            <h2 className="font-display text-sm sm:text-base font-extrabold tracking-wider uppercase text-white">
              {config.checkoutTitle}
            </h2>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90">
              <Calendar className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span>
                {selectedSessionDay === 'Saturday' ? config.saturdayDate : config.sundayDate} ·{' '}
                {config.scheduleTime} ({config.durationLabel})
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-7">
            {isClosed ? (
              <div className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-5 text-center space-y-2">
                <p className="font-display font-bold text-[#2563EB]">
                  Registrations Currently Closed
                </p>
                <p className="text-sm text-[#4B5563]">{config.expiredMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleCreateOrder} noValidate className="space-y-4">
                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3.5 text-xs sm:text-sm font-semibold text-[#2563EB]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {failedOrderState && (
                  <div className="rounded-xl border border-[#111318]/20 bg-[#F8F8F9] p-4 space-y-3">
                    <p className="text-xs sm:text-sm font-semibold text-[#111318]">
                      {failedOrderState.message}
                    </p>
                    <button
                      type="button"
                      onClick={handleRetryOrder}
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-xs font-bold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retry Razorpay Payment
                    </button>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-2">
                    Select Your 1-Day Live Slot <span className="text-[#2563EB]">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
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
                          className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2563EB] bg-[#EFF6FF] text-[#111318]'
                              : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#111318]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-sm font-extrabold text-[#111318]">
                              {opt.day}
                            </span>
                            {active && (
                              <CheckCircle2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                            )}
                          </div>
                          <div className="mt-0.5 text-[11px] font-semibold text-[#4B5563]">
                            {opt.date}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-xs font-bold text-[#111318] mb-1.5"
                  >
                    Full Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                      errors.fullName
                        ? 'border-[#2563EB] bg-[#EFF6FF]/30'
                        : 'border-[#D1D5DB] focus:border-[#111318]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-semibold text-[#2563EB]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-bold text-[#111318] mb-1.5"
                  >
                    Email Address <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                      errors.email
                        ? 'border-[#2563EB] bg-[#EFF6FF]/30'
                        : 'border-[#D1D5DB] focus:border-[#111318]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-[#2563EB]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-mobile"
                    className="block text-xs font-bold text-[#111318] mb-1.5"
                  >
                    Mobile Number (WhatsApp Number) <span className="text-[#2563EB]">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center whitespace-nowrap shrink-0 rounded-l-xl border border-r-0 border-[#D1D5DB] bg-[#F8F8F9] px-3 text-sm font-bold text-[#111318]">
                      +91
                    </span>
                    <input
                      id="checkout-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="98765 43210"
                      className={`w-full rounded-r-xl border px-3.5 py-2.5 text-sm font-medium text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.mobile
                          ? 'border-[#2563EB] bg-[#EFF6FF]/30'
                          : 'border-[#D1D5DB] focus:border-[#111318]'
                      }`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-xs font-semibold text-[#2563EB]">{errors.mobile}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-password"
                    className="block text-xs font-bold text-[#111318] mb-1.5"
                  >
                    Create Student LMS Portal Password <span className="text-[#2563EB]">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]"
                      aria-hidden="true"
                    />
                    <input
                      id="checkout-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={portalPassword}
                      onChange={(e) => setPortalPassword(e.target.value)}
                      placeholder="Minimum 6 characters for LMS Login"
                      className={`w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm font-medium text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.portalPassword
                          ? 'border-[#2563EB] bg-[#EFF6FF]/30'
                          : 'border-[#D1D5DB] focus:border-[#111318]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide LMS password' : 'Show LMS password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111318] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-[#4B5563]">
                    Save this password alongside your Email Address for workshop access &amp;
                    certificate download.
                  </p>
                  {errors.portalPassword && (
                    <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                      {errors.portalPassword}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="checkout-age"
                      className="block text-xs font-bold text-[#111318] mb-1.5"
                    >
                      Age <span className="text-[#2563EB]">*</span>
                    </label>
                    <select
                      id="checkout-age"
                      value={ageGroup}
                      onChange={(e) => setAgeGroup(e.target.value)}
                      className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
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
                      htmlFor="checkout-profession"
                      className="block text-xs font-bold text-[#111318] mb-1.5"
                    >
                      Profession <span className="text-[#2563EB]">*</span>
                    </label>
                    <select
                      id="checkout-profession"
                      value={currentStatus}
                      onChange={(e) => setCurrentStatus(e.target.value)}
                      className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                    >
                      {PARTICIPANT_STATUSES.map((prof) => (
                        <option key={prof} value={prof}>
                          {prof}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#D1D5DB] accent-[#2563EB]"
                  />
                  <span className="text-xs text-[#4B5563] leading-relaxed">
                    Send my workshop confirmation email, Booking Code, and Student LMS Portal link
                    to the email and WhatsApp number above.
                  </span>
                </label>
                {errors.consentAccepted && (
                  <p className="text-xs font-semibold text-[#2563EB]">{errors.consentAccepted}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-xl bg-[#2563EB] px-6 py-4 font-display text-base font-extrabold text-white hover:bg-[#1D4ED8] transition-colors shadow-[0_10px_24px_-8px_rgba(37,99,235,0.5)] disabled:opacity-60 cursor-pointer"
                >
                  {submitting
                    ? 'Creating Razorpay Order...'
                    : `Pay ₹${config.offerPriceInr} ${config.gstLabel} & Unlock LMS Portal`}
                </button>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] font-semibold text-[#6B7280]">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5 text-[#111318]" aria-hidden="true" />
                    256-Bit Razorpay Secured
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    Instant Mail &amp; LMS Access
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {pendingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="razorpay-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/70 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E5E7EB]">
            <div className="bg-[#111318] px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Razorpay Secured Checkout
                </p>
                <h3 id="razorpay-modal-title" className="font-display text-base font-extrabold">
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
              <div className="flex items-center justify-between rounded-xl bg-[#F8F8F9] border border-[#E5E7EB] p-4">
                <div>
                  <div className="text-xs font-semibold text-[#6B7280]">
                    Order {pendingOrder.orderId}
                  </div>
                  <div className="text-sm font-bold text-[#111318]">
                    {pendingOrder.prefill.name} · {selectedSessionDay} Pass
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl font-extrabold text-[#111318] tabular-nums">
                    ₹{pendingOrder.amountInr}
                  </div>
                  <div className="text-[11px] font-semibold text-[#2563EB]">One-time</div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Choose Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#111318]'
                        : 'border-[#E5E7EB] text-[#4B5563]'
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
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#111318]'
                        : 'border-[#E5E7EB] text-[#4B5563]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Debit / Credit Card
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] p-3 text-xs text-[#4B5563]">
                Server-side HMAC-SHA256 verification runs immediately on authorization via Django,
                followed by confirmation email delivery and instant Student LMS Portal unlock.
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
                  className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-bold text-[#4B5563] hover:text-[#111318] cursor-pointer"
                >
                  Cancel Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

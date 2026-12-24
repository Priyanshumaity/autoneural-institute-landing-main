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
  Lock,
  LogIn,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import {
  BRAND_LOGO_URL,
  IAF_LOGO_URL,
  ISO_CERTIFIED_LOGO_URL,
} from '@/data/webinarData';
import {
  AGE_GROUPS,
  PARTICIPANT_STATUSES,
  validateRegistrationInput,
} from '@/utils/webinarLogic';

const WHATS_INSIDE_ITEMS = [
  {
    title: 'AI Assistants & Research',
    detail: 'ChatGPT, Claude, Gemini, Perplexity, NotebookLM & Notion',
  },
  {
    title: 'Design, Decks & Visuals',
    detail: 'Canva, Adobe Firefly, Ideogram, PowerPoint & Google Slides',
  },
  {
    title: 'AI Video, Audio & Edits',
    detail: 'Runway, Kling, ElevenLabs & CapCut',
  },
  {
    title: 'Data, Automation & CRM',
    detail: 'Excel, Google Sheets, n8n, Postman & HubSpot CRM',
  },
  {
    title: 'Websites & App Builds',
    detail: 'Figma, Lovable, Bolt, Framer, WordPress, Supabase, GitHub & Vercel',
  },
];

const FREE_BONUS_ITEMS = [
  { label: 'AI Client & Prompt Playbook', value: '₹5,000' },
  { label: '25 n8n & Workflow Blueprints', value: '₹3,000' },
  { label: 'Pricing Calculator + AIT Completion Certificate', value: '₹2,500' },
];

export function CheckoutClient({ initialConfig }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setPortalToken, setLastVerifiedPayment } = useAppSession();

  const [config, setConfig] = useState(initialConfig);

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
  const [ageGroup, setAgeGroup] = useState('21-25');
  const [currentStatus, setCurrentStatus] = useState('IT / Software');
  const [consentAccepted, setConsentAccepted] = useState(true);

  const [couponOpen, setCouponOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponNote, setCouponNote] = useState(null);

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [pendingOrder, setPendingOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [failedOrderState, setFailedOrderState] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let active = true;
    fetch('/api/public/bootstrap', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json().catch(() => null) : null))
      .then((data) => {
        if (active && data?.webinarConfig) setConfig(data.webinarConfig);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!pendingOrder) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape' && !verifyingPayment) {
        void handleCancelPaymentModal();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function handleApplyCoupon() {
    const trimmed = couponCode.trim();
    if (!trimmed) {
      setCouponNote('Enter a coupon code, or proceed directly with the active ₹' + config.offerPriceInr + ' offer.');
      return;
    }
    setCouponNote(
      `Best promotional price (₹${config.offerPriceInr}.00 ${config.gstLabel}) is already applied automatically.`
    );
  }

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
      setFormError('Please fix the highlighted fields before continuing to payment.');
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
      const data = await resp.json().catch(() => ({}));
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
      const authData = await authRes.json().catch(() => ({}));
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
      const verified = await verifyRes.json().catch(() => ({}));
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
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setFormError(data.error || 'Could not retry payment.');
        return;
      }
      setFailedOrderState(null);
      setPendingOrder(data);
    } catch {
      setFormError('Network error while retrying payment order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const isClosed = config.offerStatus !== 'active';
  const formattedPrice = Number(config.offerPriceInr || 9).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 lg:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#111827] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Workshop Page
          </Link>
          <Link
            href="/student"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-bold text-[#111827] hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
          >
            <LogIn className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Already paid? LMS Login
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
          {/* LEFT COLUMN: Workshop Summary (Matches Reference Layout) */}
          <section className="lg:col-span-6 lg:pr-12 lg:border-r lg:border-[#E5E7EB] space-y-6">
            <div className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural Institute of Technology"
                className="h-11 w-auto"
              />
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-[#111827] leading-[1.18]">
                {config.title || 'AI Tools, ChatGPT & Workflow Automation — 3-Hour Live Workshop'}
              </h1>
              <div className="h-[3px] w-10 bg-[#111827] rounded-full" aria-hidden="true" />
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#1F2937]">
              <p className="font-bold text-[#111827]">
                Ready to save 2+ hours daily with AI tools &amp; automation?
              </p>

              <p>
                Master <strong className="font-bold">28 powerful AI tools</strong> to research,
                design, create videos, analyze data, automate workflows &amp; build apps — guided
                live by mentors from{' '}
                <strong className="font-bold">Microsoft, Jio, McKinsey &amp; Deloitte</strong>.{' '}
                <em className="italic text-[#374151]">No prior coding knowledge required.</em>
              </p>

              <p className="font-bold text-[#111827]">
                3 Fast-Action Bonuses Worth ₹10,500!! FREE for Today&apos;s Registrants.
              </p>

              <p className="text-sm text-[#4B5563]">
                Pick your live 1-day slot: <strong className="text-[#111827]">{config.saturdayDate}</strong> or{' '}
                <strong className="text-[#111827]">{config.sundayDate}</strong> at{' '}
                <strong className="text-[#111827]">{config.scheduleTime}</strong> ({config.durationLabel} · {config.meetingPlatform}).
              </p>

              <p className="flex items-start gap-2 text-sm text-[#1F2937]">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>GST invoice &amp; verified AIT completion certificate included.</span>
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="font-display text-sm font-extrabold text-[#111827]">
                What&apos;s Inside:
              </h2>
              <ul className="space-y-2 text-sm text-[#374151] list-disc pl-5 marker:text-[#111827]">
                {WHATS_INSIDE_ITEMS.map((item) => (
                  <li key={item.title}>
                    <strong className="font-bold text-[#111827]">{item.title}</strong> — {item.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="font-display text-sm font-extrabold text-[#111827]">
                Plus Everything You Get:
              </h2>
              <ul className="space-y-2 text-sm text-[#374151] list-disc pl-5 marker:text-[#111827]">
                {FREE_BONUS_ITEMS.map((bonus) => (
                  <li key={bonus.label}>
                    {bonus.label} worth <strong className="font-bold text-[#111827]">{bonus.value}</strong> for{' '}
                    <strong className="font-bold text-[#111827]">FREE</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <img
                  src={ISO_CERTIFIED_LOGO_URL}
                  alt="ISO 9001:2015 Certified Company"
                  className="h-10 w-10 object-contain"
                />
                <div className="text-[11px] leading-tight">
                  <div className="font-bold text-[#111827]">ISO 9001:2015</div>
                  <div className="text-[#6B7280]">Certified Quality</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={IAF_LOGO_URL}
                  alt="IAF International Accreditation Forum"
                  className="h-9 w-auto object-contain"
                />
                <div className="text-[11px] leading-tight">
                  <div className="font-bold text-[#111827]">IAF</div>
                  <div className="text-[#6B7280]">Accreditation Forum</div>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: Payment Details Form Card (Matches Reference Layout) */}
          <section className="lg:col-span-6 lg:pl-12 lg:sticky lg:top-8">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#111827]">
                Payment Details
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Complete your purchase by providing your payment details.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-[0_1px_4px_rgba(17,24,39,0.04)]">
              {isClosed ? (
                <div className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-5 text-center space-y-2">
                  <p className="font-display font-bold text-[#2563EB]">
                    Registrations Currently Closed
                  </p>
                  <p className="text-sm text-[#4B5563]">{config.expiredMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleCreateOrder} noValidate className="space-y-4">
                  <div className="text-sm font-medium text-[#1F2937]">
                    Billing Information
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {failedOrderState && (
                    <div className="rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] p-3.5 space-y-2">
                      <p className="text-xs font-semibold text-[#111827]">
                        {failedOrderState.message}
                      </p>
                      <button
                        type="button"
                        onClick={handleRetryOrder}
                        disabled={submitting}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D2D2D] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#111827] transition-colors cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Retry Razorpay Payment
                      </button>
                    </div>
                  )}

                  {/* Compact Live Slot Toggle */}
                  <div>
                    <span className="block text-[11px] font-semibold text-[#6B7280] mb-1.5">
                      Choose Live Slot <span className="text-rose-500">*</span>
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
                            className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#111827] bg-[#F3F4F6] text-[#111827]'
                                : 'border-[#D1D5DB] bg-white text-[#4B5563] hover:border-[#9CA3AF]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-bold text-[#111827]">{opt.day}</span>
                              {active ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                              ) : (
                                <Calendar className="h-3.5 w-3.5 text-[#9CA3AF] shrink-0" aria-hidden="true" />
                              )}
                            </div>
                            <div className="text-[11px] text-[#6B7280] truncate">{opt.date}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label htmlFor="checkout-fullName" className="sr-only">
                      Name
                    </label>
                    <input
                      id="checkout-fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Name*"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#111827]/15 ${
                        errors.fullName
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-[#D1D5DB] bg-white focus:border-[#111827]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="checkout-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email*"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#111827]/15 ${
                        errors.email
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-[#D1D5DB] bg-white focus:border-[#111827]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                    )}
                  </div>

                  {/* WhatsApp Number with Flag + +91 */}
                  <div>
                    <label
                      htmlFor="checkout-mobile"
                      className="block text-[11px] font-medium text-[#374151] mb-1"
                    >
                      WhatsApp Number <span className="text-rose-500">*</span>
                    </label>
                    <div
                      className={`flex items-center rounded-lg border overflow-hidden focus-within:ring-2 focus-within:ring-[#111827]/15 ${
                        errors.mobile
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-[#D1D5DB] bg-white focus-within:border-[#111827]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-2.5 border-r border-[#E5E7EB] bg-[#FAFAFA] text-sm font-medium text-[#111827] shrink-0">
                        <span aria-hidden="true" className="text-base leading-none">
                          🇮🇳
                        </span>
                        <span>+91</span>
                      </span>
                      <input
                        id="checkout-mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.mobile}</p>
                    )}
                  </div>

                  {/* Age & Profession */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="checkout-age"
                        className="block text-[11px] font-medium text-[#374151] mb-1"
                      >
                        Age Group <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="checkout-age"
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value)}
                        className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2.5 text-xs sm:text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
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
                        className="block text-[11px] font-medium text-[#374151] mb-1"
                      >
                        Profession <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="checkout-profession"
                        value={currentStatus}
                        onChange={(e) => setCurrentStatus(e.target.value)}
                        className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2.5 text-xs sm:text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
                      >
                        {PARTICIPANT_STATUSES.map((prof) => (
                          <option key={prof} value={prof}>
                            {prof}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* LMS Access Password */}
                  <div>
                    <label
                      htmlFor="checkout-password"
                      className="block text-[11px] font-medium text-[#374151] mb-1"
                    >
                      Create Portal Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="checkout-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={portalPassword}
                        onChange={(e) => setPortalPassword(e.target.value)}
                        placeholder="Min 6 characters for workshop access"
                        className={`w-full rounded-lg border pl-3.5 pr-10 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#111827]/15 ${
                          errors.portalPassword
                            ? 'border-rose-500 bg-rose-50/40'
                            : 'border-[#D1D5DB] bg-white focus:border-[#111827]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.portalPassword && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.portalPassword}
                      </p>
                    )}
                  </div>

                  {/* Collapsible Coupon Link (Matches Screenshot) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setCouponOpen((prev) => !prev);
                        setCouponNote(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#374151] hover:text-[#111827] cursor-pointer"
                    >
                      <Tag className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
                      Have a coupon code?
                    </button>
                    {couponOpen && (
                      <div className="mt-2 space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder="Enter coupon code"
                            className="flex-1 rounded-lg border border-[#D1D5DB] px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleApplyCoupon}
                            className="rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                        {couponNote && (
                          <p className="text-[11px] text-emerald-700 font-medium">{couponNote}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bordered Email & WhatsApp Delivery Notice Box (Matches Screenshot) */}
                  <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3.5 space-y-3">
                    <div className="flex items-start gap-3 text-xs sm:text-[13px] text-[#4B5563]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-rose-50 text-rose-600">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="leading-snug pt-0.5">
                        You will get access to the workshop &amp; bonuses on this email
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-xs sm:text-[13px] text-[#4B5563]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="leading-snug pt-0.5">
                        We&apos;ll send your Zoom link &amp; WhatsApp updates on this number
                      </span>
                    </div>
                  </div>

                  {/* Consent & Terms */}
                  <label className="flex items-center justify-center gap-2 pt-0.5 cursor-pointer text-center">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-[#D1D5DB] accent-[#2D2D2D]"
                    />
                    <span className="text-[11px] text-[#6B7280]">
                      By proceeding you agree to our{' '}
                      <span className="underline">Terms</span>,{' '}
                      <span className="underline">Privacy</span> &amp;{' '}
                      <span className="underline">Refund Policy</span>.
                    </span>
                  </label>
                  {errors.consentAccepted && (
                    <p className="text-center text-xs font-medium text-rose-600">
                      {errors.consentAccepted}
                    </p>
                  )}

                  {/* Full-Width Dark Pay Button (Matches Screenshot) */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-[#2D2D2D] hover:bg-[#111827] px-6 py-3.5 font-display text-base font-bold text-white transition-colors disabled:opacity-60 cursor-pointer shadow-sm"
                  >
                    {submitting
                      ? 'Preparing Secure Payment...'
                      : `Pay ₹${formattedPrice}`}
                  </button>
                  {config.gstLabel && (
                    <p className="text-center text-[11px] text-[#6B7280] -mt-2">
                      ₹{config.offerPriceInr} {config.gstLabel} · One-time payment
                    </p>
                  )}

                  {/* Payment Method Badges Row (Matches Screenshot) */}
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-bold text-[#1F2937]">
                      G<span className="text-[#4285F4]">P</span>
                      <span className="text-[#EA4335]">a</span>
                      <span className="text-[#FBBC05]">y</span>
                    </span>
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#00BAF2]">
                      Paytm
                    </span>
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-bold text-[#5F259F]">
                      PhonePe
                    </span>
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-extrabold italic text-[#097939]">
                      UPI
                    </span>
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-extrabold italic text-[#1A1F71]">
                      VISA
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EB001B] inline-block" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F79E1B] -ml-1 inline-block opacity-90" />
                    </span>
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-extrabold italic text-[#0057A0]">
                      RuPay
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded bg-[#0066B2] px-1.5 py-0.5 text-[9px] font-bold text-white">
                      <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                      PCI DSS
                    </span>
                  </div>

                  {/* Powered By Razorpay */}
                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
                    <Lock className="h-3 w-3 text-[#4B5563]" aria-hidden="true" />
                    <span>Powered By</span>
                    <span className="font-display font-extrabold text-[#072654] tracking-tight">
                      Razorpay
                    </span>
                  </div>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Razorpay Secured Checkout Modal */}
      {pendingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="razorpay-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E5E7EB]">
            <div className="bg-[#111827] px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Razorpay Secured Payment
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
              <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-4">
                <div>
                  <div className="text-xs font-semibold text-[#6B7280]">
                    Order {pendingOrder.orderId}
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    {pendingOrder.prefill.name} · {selectedSessionDay} Pass
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl font-extrabold text-[#111827] tabular-nums">
                    ₹{pendingOrder.amountInr}.00
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700">One-time</div>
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
                        ? 'border-[#111827] bg-[#F3F4F6] text-[#111827]'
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
                        ? 'border-[#111827] bg-[#F3F4F6] text-[#111827]'
                        : 'border-[#E5E7EB] text-[#4B5563]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Debit / Credit Card
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs text-[#4B5563]">
                Server-side HMAC-SHA256 verification runs immediately upon authorization, followed
                by booking confirmation email and instant seat lock.
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleAuthorizeSandboxPayment}
                  disabled={verifyingPayment}
                  className="w-full rounded-xl bg-[#2D2D2D] hover:bg-[#111827] px-5 py-3.5 font-display text-sm font-extrabold text-white transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {verifyingPayment
                    ? 'Verifying Payment & Sending Confirmation...'
                    : `Complete Payment · ₹${pendingOrder.amountInr}.00`}
                </button>
                <button
                  type="button"
                  onClick={handleCancelPaymentModal}
                  disabled={verifyingPayment}
                  className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-bold text-[#4B5563] hover:text-[#111827] cursor-pointer"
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

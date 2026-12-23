'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Gift,
  HelpCircle,
  Home,
  Info,
  LogOut,
  Menu,
  MessageSquare,
  Play,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
  Video,
  X,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import {
  BRAND_LOGO_URL,
  LEARNING_MODULES,
  LMS_PREVIEW_IMAGE_URL,
  PORTAL_CHECKLIST_ITEMS,
  PORTAL_LEARN_CARDS,
} from '@/data/webinarData';
import {
  AGE_GROUPS,
  PARTICIPANT_STATUSES,
  computeDaysUntilSession,
} from '@/utils/webinarLogic';

export function StudentPortalClient() {
  const { portalToken, setPortalToken } = useAppSession();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(portalToken));
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [helpBannerVisible, setHelpBannerVisible] = useState(true);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginAccessKey, setLoginAccessKey] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [actionBusy, setActionBusy] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  const [profileName, setProfileName] = useState('');
  const [profileAge, setProfileAge] = useState('21-25');
  const [profileProfession, setProfileProfession] = useState('IT / Software');

  const [supportTopic, setSupportTopic] = useState('Class Schedule & Joining Link');
  const [supportMessage, setSupportMessage] = useState('');

  const [submissionUrl, setSubmissionUrl] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [certVerification, setCertVerification] = useState(null);

  const fetchPortalMe = useCallback(
    async (token) => {
      setLoading(true);
      try {
        const res = await fetch('/api/portal/me', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (!res.ok) {
          setPortalToken(null);
          setData(null);
          return;
        }
        const json = await res.json();
        setData(json);
        setProfileName(json.registration.fullName);
        setProfileAge(json.registration.ageGroup);
        setProfileProfession(json.registration.currentStatus);
      } finally {
        setLoading(false);
      }
    },
    [setPortalToken]
  );

  useEffect(() => {
    if (portalToken) {
      void fetchPortalMe(portalToken);
    } else {
      setLoading(false);
    }
  }, [portalToken, fetchPortalMe]);

  useEffect(() => {
    if (!previewModalOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setPreviewModalOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewModalOpen]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch('/api/portal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginAccessKey,
          accessKey: loginAccessKey,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || 'Could not sign in.');
        return;
      }
      setPortalToken(json.portalToken);
      setData({
        registration: json.registration,
        webinarConfig: json.webinarConfig,
        bonuses: json.bonuses,
        latestEmail: json.latestEmail,
        tickets: json.tickets || [],
        lms: json.lms || null,
      });
      setProfileName(json.registration.fullName);
      setProfileAge(json.registration.ageGroup);
      setProfileProfession(json.registration.currentStatus);
    } catch {
      setLoginError('Network error while signing in to Student LMS Portal.');
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleReschedule(newDay) {
    if (!portalToken || !data) return;
    setActionBusy(true);
    setActionNotice(null);
    try {
      const res = await fetch('/api/portal/reschedule', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${portalToken}`,
        },
        body: JSON.stringify({ selectedSessionDay: newDay }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                registration: json.registration,
                latestEmail: json.latestEmail,
              }
            : prev
        );
        setActionNotice(
          `Rescheduled to ${newDay}! Updated confirmation email sent to ${json.registration.email}.`
        );
      } else {
        setActionNotice(json.error || 'Could not reschedule your workshop slot.');
      }
    } catch {
      setActionNotice('Network error while rescheduling your workshop slot.');
    } finally {
      setActionBusy(false);
    }
  }

  async function handleToggleChecklist(itemId) {
    if (!portalToken || !data) return;
    try {
      const res = await fetch('/api/portal/checklist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${portalToken}`,
        },
        body: JSON.stringify({ itemId }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                registration: {
                  ...prev.registration,
                  checklistCompletedIds: json.checklistCompletedIds,
                },
              }
            : prev
        );
      } else {
        setActionNotice(json.error || 'Could not update checklist item.');
      }
    } catch {
      setActionNotice('Network error while updating checklist.');
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    if (!portalToken) return;
    setActionBusy(true);
    setActionNotice(null);
    try {
      const res = await fetch('/api/portal/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${portalToken}`,
        },
        body: JSON.stringify({
          fullName: profileName,
          ageGroup: profileAge,
          currentStatus: profileProfession,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setData((prev) => (prev ? { ...prev, registration: json.registration } : prev));
        setActionNotice('Your student profile has been updated.');
      } else {
        setActionNotice(json.error || 'Could not save profile changes.');
      }
    } catch {
      setActionNotice('Network error while saving profile changes.');
    } finally {
      setActionBusy(false);
    }
  }

  async function handleSubmitSupport(e) {
    e.preventDefault();
    if (!portalToken || !supportMessage.trim()) return;
    setActionBusy(true);
    setActionNotice(null);
    try {
      const res = await fetch('/api/portal/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${portalToken}`,
        },
        body: JSON.stringify({
          topic: supportTopic,
          message: supportMessage,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setSupportMessage('');
        setData((prev) =>
          prev ? { ...prev, tickets: [json.ticket, ...(prev.tickets || [])] } : prev
        );
        setActionNotice('Your question has been sent to the AutoNeural mentor desk.');
      } else {
        setActionNotice(json.error || 'Could not submit your support question.');
      }
    } catch {
      setActionNotice('Network error while sending support question.');
    } finally {
      setActionBusy(false);
    }
  }

  async function handleSubmitAssignment(e) {
    e.preventDefault();
    if (!portalToken || !submissionNotes.trim()) return;
    setActionBusy(true);
    setActionNotice(null);
    try {
      const defaultAssignmentId = data?.lms?.assignments?.[0]?.id || 1;
      const res = await fetch('/api/assessments/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${portalToken}`,
        },
        body: JSON.stringify({
          assignmentId: defaultAssignmentId,
          submissionUrl: submissionUrl.trim(),
          notes: submissionNotes.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionNotice(json.error || 'Could not submit assignment.');
        return;
      }
      setSubmissionUrl('');
      setSubmissionNotes('');
      setActionNotice('Your practical workflow build has been submitted for mentor review!');
      await fetchPortalMe(portalToken);
    } catch {
      setActionNotice('Network error while submitting your project.');
    } finally {
      setActionBusy(false);
    }
  }

  async function handleDownloadMaterial(material) {
    if (!portalToken) return;
    try {
      const res = await fetch(`/api/lms/materials/${material.id}/download`, {
        headers: { Authorization: `Bearer ${portalToken}` },
      });
      if (!res.ok) {
        setActionNotice('Could not download learning material.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = material.fileName || 'resource';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setActionNotice('Network error while downloading learning material.');
    }
  }

  async function handleVerifyCertificate(code) {
    if (!code) return;
    try {
      const res = await fetch(`/api/certificates/verify/${encodeURIComponent(code)}`);
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        setCertVerification({ valid: false });
        return;
      }
      setCertVerification(json);
    } catch {
      setCertVerification({ valid: false });
    }
  }

  function handleLogout() {
    setPortalToken(null);
    setData(null);
    setActiveTab('home');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F8F9] flex items-center justify-center text-sm font-bold text-[#4B5563]">
        Loading your AutoNeural Student LMS Portal...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#F8F8F9] flex flex-col justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <Link href="/" className="inline-block">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural Institute of Technology"
                className="h-10 w-auto mx-auto"
              />
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
              Student LMS Portal Login
            </h1>
            <p className="text-sm text-[#4B5563]">
              Sign in with the Registered Email ID and Password you created during registration (or
              your Booking Code / mobile number).
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4"
          >
            {loginError && (
              <div
                role="alert"
                className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#2563EB]"
              >
                {loginError}
              </div>
            )}

            <div>
              <label
                htmlFor="portal-email"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                LMS Login ID (Registered Email)
              </label>
              <input
                id="portal-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="portal-access-key"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                Password (or Booking Code / Mobile)
              </label>
              <div className="relative">
                <input
                  id="portal-access-key"
                  type={showLoginPassword ? 'text' : 'password'}
                  required
                  value={loginAccessKey}
                  onChange={(e) => setLoginAccessKey(e.target.value)}
                  placeholder="Enter your password or AN-2026-XXXXXX"
                  className="w-full rounded-xl border border-[#D1D5DB] pl-3.5 pr-10 py-2.5 text-sm font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((prev) => !prev)}
                  aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111318] cursor-pointer"
                >
                  {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-xl bg-[#2563EB] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loginLoading ? 'Verifying Enrollment...' : 'Enter Student LMS Portal →'}
            </button>

            <div className="pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-xs font-semibold text-[#4B5563]">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-[#111318]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Website
              </Link>
              <Link href="/checkout" className="text-[#2563EB] hover:underline font-bold">
                Book a ₹9 Seat →
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const { registration, webinarConfig, bonuses, latestEmail, tickets, lms } = data;
  const sessionDateLabel =
    registration.selectedSessionDay === 'Saturday'
      ? webinarConfig.saturdayDate
      : webinarConfig.sundayDate;
  const daysLeft = computeDaysUntilSession(sessionDateLabel);
  const progressPercent = lms?.progressPercent ?? 0;
  const cert = lms?.certificate || null;

  const navGroups = [
    {
      heading: 'MAIN',
      items: [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'notifications', label: 'Notifications', icon: Bell },
      ],
    },
    {
      heading: 'GENERAL',
      items: [
        { id: 'get-ready', label: 'Get Ready', icon: FileCheck2 },
        { id: 'materials', label: 'Course Materials & Project', icon: ClipboardCheck },
        { id: 'ai-feed', label: 'AI Feed', icon: Sparkles },
        { id: 'wins', label: 'Wins', icon: Trophy },
        { id: 'reschedule', label: 'Reschedule your Workshop', icon: Calendar },
        { id: 'certificate', label: 'Certificate Hub', icon: Award },
        { id: 'bonus', label: 'Bonus Learning', icon: Gift },
      ],
    },
    {
      heading: 'MY ACCOUNT',
      items: [{ id: 'profile', label: 'Profile', icon: User }],
    },
    {
      heading: 'SETTINGS',
      items: [{ id: 'support', label: 'Support', icon: HelpCircle }],
    },
  ];

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E5E7EB]">
      <div className="p-4 space-y-5 overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="AutoNeural Home">
            <img
              src={BRAND_LOGO_URL}
              alt="AutoNeural Institute of Technology"
              className="h-8 w-auto"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close portal sidebar"
            className="lg:hidden rounded-lg p-1.5 text-[#4B5563] hover:bg-[#F8F8F9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search portal sections"
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] pl-9 pr-3 py-2 text-xs font-medium text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#111318] focus:bg-white focus:outline-none"
          />
        </div>

        <nav className="space-y-5" aria-label="Student LMS navigation">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter(
              (item) =>
                !normalizedSearch ||
                item.label.toLowerCase().includes(normalizedSearch)
            );
            if (!visibleItems.length) return null;
            return (
              <div key={group.heading} className="space-y-1">
                <div className="px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  {group.heading}
                </div>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setActionNotice(null);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EFF6FF] text-[#2563EB] font-bold border border-[#DBEAFE]'
                          : 'text-[#374151] hover:bg-[#F8F8F9] hover:text-[#111318]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#2563EB]' : 'text-[#6B7280]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-[#E5E7EB] space-y-1.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#4B5563] hover:bg-[#F8F8F9] hover:text-[#111318]"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F8F9] text-[#111318] flex">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-[#111318]/50"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 bg-white border-b border-[#E5E7EB] px-4 py-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open student portal menu"
            className="rounded-lg border border-[#E5E7EB] p-2 text-[#111318]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <img
            src={BRAND_LOGO_URL}
            alt="AutoNeural Institute of Technology"
            className="h-7 w-auto"
          />
          <span className="font-mono text-[11px] font-bold text-[#2563EB]">
            {registration.registrationCode}
          </span>
        </header>

        <main className="flex-1 p-5 sm:p-7 lg:px-10 lg:pt-7 pb-24 lg:pb-24 max-w-6xl w-full mx-auto space-y-6">
          {actionNotice && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs sm:text-sm font-bold text-[#111318]">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                {actionNotice}
              </span>
              <button
                type="button"
                onClick={() => setActionNotice(null)}
                aria-label="Dismiss notice"
                className="text-[#6B7280] hover:text-[#111318]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {activeTab === 'home' && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318]">
                    Welcome to AutoNeural, {registration.fullName}
                  </h1>
                  <p className="mt-1.5 text-sm sm:text-base text-[#4B5563]">
                    {daysLeft === 0
                      ? 'Your live workshop is today! Check your schedule details below.'
                      : `Your workshop is in ${daysLeft} ${
                          daysLeft === 1 ? 'day' : 'days'
                        }. Until then explore the portal`}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-bold">
                  LMS Progress: <span className="text-[#2563EB] tabular-nums">{progressPercent}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <div className="xl:col-span-6 rounded-3xl border border-[#E5E7EB] bg-gradient-to-br from-white via-white to-[#EFF6FF]/60 p-6 sm:p-7 flex flex-col justify-between shadow-xs">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#111318] px-3 py-1 text-[11px] font-bold text-white">
                        {registration.selectedSessionDay} Batch · Confirmed
                      </span>
                      <span className="font-mono text-xs font-bold text-[#2563EB]">
                        {registration.registrationCode}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#111318] leading-snug">
                      {webinarConfig.title} — {sessionDateLabel}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-[#374151] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Video className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                        {webinarConfig.meetingPlatform}
                      </span>
                      <span className="text-[#D1D5DB]">|</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-[#111318]" aria-hidden="true" />
                        {sessionDateLabel}
                      </span>
                      <span className="text-[#D1D5DB]">|</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#111318]" aria-hidden="true" />
                        {webinarConfig.scheduleTime}
                      </span>
                      <span className="text-[#D1D5DB]">|</span>
                      <span>{webinarConfig.durationLabel}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E7EB] space-y-3">
                    {webinarConfig.showJoiningLink ? (
                      <a
                        href={webinarConfig.liveJoinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white hover:bg-[#1D4ED8] transition-colors"
                      >
                        Join Live {webinarConfig.meetingPlatform} Session
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4B5563]">
                        <Info className="h-4 w-4 text-[#111318] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          Joining link will be updated here 48 hours before the workshop start time
                        </span>
                      </div>
                    )}

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab('reschedule')}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                      >
                        Explore other dates for this workshop
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="xl:col-span-6 flex flex-col">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#111318] mb-3">
                    Here&apos;s what to expect
                  </h2>
                  <button
                    type="button"
                    onClick={() => setPreviewModalOpen(true)}
                    className="group relative flex-1 min-h-[240px] overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#111318] text-left cursor-pointer shadow-xs"
                  >
                    <img
                      src={LMS_PREVIEW_IMAGE_URL}
                      alt="Preview of live AutoNeural AI Agents workshop session"
                      className="h-full w-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/25 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl group-hover:bg-[#1D4ED8] transition-colors">
                        <Play className="h-6 w-6 fill-white ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-bold text-white">
                      <span>Workshop Walkthrough · Live Agent Build</span>
                      <span className="font-mono text-white/80">{webinarConfig.durationLabel}</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#111318]">
                  What you&apos;ll learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {PORTAL_LEARN_CARDS.map((card, idx) => (
                    <article
                      key={card.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between hover:border-[#2563EB]/50 transition-colors"
                    >
                      <div>
                        <div className="rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] p-4 mb-4 flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-[#2563EB]">
                            0{idx + 1}
                          </span>
                          <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-[#111318] border border-[#E5E7EB]">
                            {card.tag}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-extrabold text-[#111318]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                          {card.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
                  Learning Materials, Attendance &amp; Project Build
                </h1>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Download instructor files, track your cohort attendance, and submit your practical AI Agent build for mentor grading.
                </p>
              </div>

              {/* Learning Materials */}
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-extrabold text-[#111318] flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  Course Materials ({lms?.materials?.length || 0})
                </h2>
                {!lms?.materials?.length ? (
                  <p className="text-xs text-[#6B7280]">
                    No downloadable files uploaded yet — instructors post workshop templates &amp; slides here before the session.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {lms.materials.map((mat) => (
                      <div
                        key={mat.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#111318]">{mat.title}</div>
                          <div className="text-xs text-[#6B7280]">
                            {mat.fileName} · {Math.max(1, Math.round((mat.sizeBytes || 0) / 1024))} KB
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDownloadMaterial(mat)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-4 py-2 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Attendance Records */}
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <h2 className="font-display text-lg font-extrabold text-[#111318]">
                  Attendance &amp; Progress ({progressPercent}%)
                </h2>
                {!lms?.attendance?.length ? (
                  <p className="text-xs text-[#6B7280]">
                    Attendance is recorded live during your {registration.selectedSessionDay} cohort ({sessionDateLabel}).
                  </p>
                ) : (
                  <div className="space-y-2">
                    {lms.attendance.map((att) => (
                      <div
                        key={att.id}
                        className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] px-4 py-3 text-xs font-bold"
                      >
                        <span>{att.sessionLabel}</span>
                        <span className="uppercase text-[#2563EB]">
                          {att.status} · {att.completionPercent}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Practical Assignment Submission */}
              <form
                onSubmit={handleSubmitAssignment}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-extrabold text-[#111318]">
                  {lms?.assignments?.[0]?.title || 'AI Agent Practical Workflow Exercise'}
                </h2>
                <p className="text-xs text-[#4B5563]">
                  {lms?.assignments?.[0]?.instructions ||
                    'Build a multi-step n8n or AI prompt automation workflow and share your approach below for merit review.'}
                </p>
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">
                    Workflow / GitHub / Loom Link (optional, https://)
                  </label>
                  <input
                    type="url"
                    value={submissionUrl}
                    onChange={(e) => setSubmissionUrl(e.target.value)}
                    placeholder="https://github.com/your-workflow"
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">
                    Summary of Your Practical Build *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={submissionNotes}
                    onChange={(e) => setSubmissionNotes(e.target.value)}
                    placeholder="Describe your triggers, LLM prompts, and expected business outcome..."
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-bold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {actionBusy ? 'Submitting...' : 'Submit Project For Mentor Review'}
                </button>

                {lms?.submissions?.length > 0 && (
                  <div className="pt-4 border-t border-[#F3F4F6] space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                      Your Submissions
                    </h3>
                    {lms.submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] p-3.5 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>Status: {sub.status.toUpperCase()}</span>
                          {sub.score !== null && sub.score !== undefined && (
                            <span className="text-[#2563EB]">Score: {sub.score}/100</span>
                          )}
                        </div>
                        <p className="text-[#374151]">{sub.notes}</p>
                        {sub.facultyFeedback && (
                          <p className="text-[#2563EB] font-semibold">
                            Mentor Feedback: {sub.facultyFeedback}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </div>
          )}

          {activeTab === 'reschedule' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
                  Reschedule Your Workshop
                </h1>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Switch between Saturday and Sunday cohorts anytime before the session starts.
                  We automatically send an updated confirmation email.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { day: 'Saturday', date: webinarConfig.saturdayDate },
                  { day: 'Sunday', date: webinarConfig.sundayDate },
                ].map((slot) => {
                  const isCurrent = registration.selectedSessionDay === slot.day;
                  return (
                    <div
                      key={slot.day}
                      className={`rounded-2xl border p-6 bg-white space-y-4 ${
                        isCurrent ? 'border-[#2563EB] ring-1 ring-[#2563EB]/20' : 'border-[#E5E7EB]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-extrabold text-[#111318]">
                          {slot.day}
                        </span>
                        {isCurrent && (
                          <span className="rounded-full bg-[#EFF6FF] px-3 py-0.5 text-xs font-bold text-[#2563EB]">
                            Current Slot
                          </span>
                        )}
                      </div>
                      <div className="space-y-1 text-sm font-semibold text-[#4B5563]">
                        <div>{slot.date}</div>
                        <div>
                          {webinarConfig.scheduleTime} · {webinarConfig.durationLabel} (
                          {webinarConfig.meetingPlatform})
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={isCurrent || actionBusy}
                        onClick={() => handleReschedule(slot.day)}
                        className={`w-full rounded-xl px-4 py-3 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed ${
                          isCurrent
                            ? 'bg-[#F3F4F6] text-[#6B7280]'
                            : 'bg-[#111318] text-white hover:bg-[#2563EB]'
                        }`}
                      >
                        {isCurrent
                          ? 'Selected'
                          : actionBusy
                            ? 'Updating Schedule...'
                            : `Switch to ${slot.day}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'get-ready' && (
            <div className="space-y-5 max-w-3xl">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
                  Get Ready for Your Live Session
                </h1>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Complete these 4 quick steps before {sessionDateLabel} so you build your AI Agent
                  smoothly alongside our mentors.
                </p>
              </div>

              <div className="space-y-3">
                {PORTAL_CHECKLIST_ITEMS.map((item) => {
                  const checked = registration.checklistCompletedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleToggleChecklist(item.id)}
                      className={`w-full flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                        checked
                          ? 'border-[#2563EB]/40 bg-[#EFF6FF]/40'
                          : 'border-[#E5E7EB] bg-white hover:border-[#111318]/30'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 mt-0.5 ${
                          checked ? 'text-[#2563EB]' : 'text-[#D1D5DB]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <div
                          className={`text-sm font-bold ${
                            checked ? 'line-through text-[#6B7280]' : 'text-[#111318]'
                          }`}
                        >
                          {item.title}
                        </div>
                        <p className="mt-0.5 text-xs text-[#4B5563]">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5 max-w-3xl">
              <h1 className="font-display text-2xl font-extrabold text-[#111318]">
                Notifications &amp; Sent Emails
              </h1>
              {latestEmail ? (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2563EB]">
                    <span>Latest Confirmation Email</span>
                    <span className="font-mono">{latestEmail.registrationCode}</span>
                  </div>
                  <h2 className="font-display text-base font-extrabold text-[#111318]">
                    {latestEmail.subject}
                  </h2>
                  <div className="space-y-1.5 text-sm text-[#4B5563]">
                    {latestEmail.previewLines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#4B5563]">No notifications yet.</p>
              )}
            </div>
          )}

          {activeTab === 'bonus' && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
                  Bonus Learning Kit (₹10,500 Value — Unlocked Free)
                </h1>
                <p className="mt-1 text-sm text-[#4B5563]">
                  All 3 fast-action bonus kits included with your confirmed seat.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bonuses.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="font-mono text-[#2563EB]">{b.code}</span>
                      <span className="rounded-md bg-[#111318] px-2 py-0.5 text-white">
                        Unlocked
                      </span>
                    </div>
                    <h2 className="font-display text-base font-extrabold text-[#111318]">
                      {b.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B5563]">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'certificate' && (
            <div className="max-w-2xl rounded-3xl border border-[#E5E7EB] bg-white p-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                <Award className="h-4 w-4" aria-hidden="true" />
                AutoNeural Completion Certificate
              </div>
              <h1 className="font-display text-2xl font-extrabold text-[#111318]">
                Reserved for {cert?.holderName || registration.fullName}
              </h1>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Your verifiable AutoNeural Institute of Technology credential is linked to your{' '}
                {registration.selectedSessionDay} cohort ({sessionDateLabel}).
              </p>
              <div className="rounded-2xl border border-dashed border-[#D1D5DB] bg-[#F8F8F9] p-5 text-xs font-mono text-[#4B5563] space-y-2">
                <div>
                  Credential Code: <strong className="text-[#111318]">{cert?.credentialCode || registration.registrationCode}</strong>
                </div>
                <div>
                  Status: {cert?.revoked ? 'REVOKED' : cert ? 'ISSUED & ACTIVE' : 'PENDING'}
                </div>
              </div>
              {cert?.credentialCode && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => void handleVerifyCertificate(cert.credentialCode)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Verify Credential Authenticity Now
                  </button>
                  {certVerification && (
                    <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] p-3 text-xs font-bold text-[#111318]">
                      {certVerification.valid
                        ? `Verified Active Credential (${certVerification.certificate.credentialCode}) for ${certVerification.certificate.holderName}`
                        : 'Certificate is not active or has been revoked.'}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {(activeTab === 'ai-feed' || activeTab === 'wins') && (
            <div className="space-y-5 max-w-4xl">
              <h1 className="font-display text-2xl font-extrabold text-[#111318]">
                {activeTab === 'ai-feed'
                  ? 'Curated AI Insights & Feed'
                  : 'Cohort Builder Wins'}
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(lms?.modules?.length ? lms.modules : LEARNING_MODULES).slice(0, 4).map((m) => (
                  <div
                    key={m.number}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2"
                  >
                    <span className="font-mono text-xs font-bold text-[#2563EB]">
                      MODULE {m.number}
                    </span>
                    <h2 className="font-display text-base font-extrabold text-[#111318]">
                      {m.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B5563]">{m.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="max-w-xl rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 space-y-4"
            >
              <h1 className="font-display text-2xl font-extrabold text-[#111318]">
                Student Profile
              </h1>
              <div>
                <label className="block text-xs font-bold text-[#111318] mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">Age Group</label>
                  <select
                    value={profileAge}
                    onChange={(e) => setProfileAge(e.target.value)}
                    className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm"
                  >
                    {AGE_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">
                    Profession
                  </label>
                  <select
                    value={profileProfession}
                    onChange={(e) => setProfileProfession(e.target.value)}
                    className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm"
                  >
                    {PARTICIPANT_STATUSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={actionBusy}
                className="rounded-xl bg-[#111318] px-5 py-3 text-xs font-bold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                {actionBusy ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </form>
          )}

          {activeTab === 'support' && (
            <div className="max-w-2xl space-y-6">
              <form
                onSubmit={handleSubmitSupport}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4"
              >
                <h1 className="font-display text-2xl font-extrabold text-[#111318]">
                  Have Doubts? Ask AutoNeural Support
                </h1>
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">Topic</label>
                  <input
                    type="text"
                    value={supportTopic}
                    onChange={(e) => setSupportTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111318] mb-1.5">
                    Your Question
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Ask about your class schedule, joining link, or prerequisites..."
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-bold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  {actionBusy ? 'Submitting...' : 'Send Question to Mentor Desk'}
                </button>
              </form>

              {tickets.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-base font-extrabold text-[#111318]">
                    Your Recent Questions
                  </h2>
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-white p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[#111318]">{t.topic}</span>
                        <span className="text-[#2563EB] uppercase">{t.status}</span>
                      </div>
                      <p className="text-xs text-[#4B5563]">{t.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {helpBannerVisible && activeTab !== 'support' && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
          <div className="flex items-center gap-3 rounded-2xl bg-[#111318] text-white px-4 py-3 shadow-xl border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('support')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold">Have doubts? We&apos;re here to help!</span>
            </button>
            <button
              type="button"
              onClick={() => setHelpBannerVisible(false)}
              aria-label="Close help prompt"
              className="text-white/60 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {previewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Workshop Overview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/75 p-4"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Live Session Agenda
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                aria-label="Close workshop overview"
                className="rounded-lg p-1.5 text-[#4B5563] hover:bg-[#F8F8F9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#111318]">
              {webinarConfig.title}
            </h3>
            <p className="text-sm text-[#4B5563]">
              Led by Amit Kumar Das (Ex-Microsoft, JioMart OS Creator) and our 4-mentor panel across{' '}
              {webinarConfig.durationLabel} on {webinarConfig.meetingPlatform}.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#111318] font-medium">
              <li className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Part 1: AI Fundamentals, ChatGPT &amp; Gemini Productivity Systems
              </li>
              <li className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Part 2: Live End-to-End AI Agent Architecture &amp; n8n Build
              </li>
              <li className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Part 3: Business Workflow Automation, Client Track &amp; Live Q&amp;A
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setPreviewModalOpen(false)}
              className="w-full rounded-xl bg-[#111318] py-3 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
            >
              Got It — Back to Portal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Settings,
  Shield,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import { BRAND_LOGO_URL } from '@/data/webinarData';
import { formatInrNumber } from '@/utils/webinarLogic';

export function AdminDashboard() {
  const { adminToken, setAdminToken } = useAppSession();

  const [authStatus, setAuthStatus] = useState(null);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [mfaOtp, setMfaOtp] = useState('');
  const [needsMfaPrompt, setNeedsMfaPrompt] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('registrations');
  const [config, setConfig] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [emailLogs, setEmailLogs] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [facultyAccounts, setFacultyAccounts] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [saveError, setSaveError] = useState(null);

  // MFA Setup State
  const [mfaSetupInfo, setMfaSetupInfo] = useState(null);
  const [mfaVerifyCode, setMfaVerifyCode] = useState('');

  // Faculty creation state
  const [newFacultyName, setNewFacultyName] = useState('');
  const [newFacultyEmail, setNewFacultyEmail] = useState('');
  const [newFacultyPassword, setNewFacultyPassword] = useState('');

  // Course creation state
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseSlug, setNewCourseSlug] = useState('');
  const [newCoursePrice, setNewCoursePrice] = useState(9);

  // Material upload state
  const [matTitle, setMatTitle] = useState('');
  const [matFile, setMatFile] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json().catch(() => null) : null))
      .then((data) => {
        if (!active) return;
        const resolved = data || { configured: false, needsBootstrap: true, source: 'unconfigured' };
        setAuthStatus(resolved);
        if (resolved.mfaRequired) setNeedsMfaPrompt(true);
      })
      .catch(() => {
        if (active) setAuthStatus({ configured: false, needsBootstrap: true, source: 'unconfigured' });
      });
    return () => {
      active = false;
    };
  }, []);

  const loadOverview = useCallback(
    async (token) => {
      try {
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (res.status === 401 || res.status === 403) {
          setAuthError('Your admin session expired. Please sign in again.');
          setAdminToken(null);
          return;
        }
        if (!res.ok) {
          setSaveError('Failed to load latest records from database. Please click Refresh.');
          return;
        }
        const data = await res.json();
        setConfig(data.webinarConfig);
        setRegistrations(data.registrations || []);
        setEmailLogs(data.emailLogs || []);
        setSupportTickets(data.supportTickets || []);
        setTransactions(data.transactions || []);
        setCourses(data.courses || []);
        setMaterials(data.materials || []);
        setCertificates(data.certificates || []);
        setFacultyAccounts(data.facultyAccounts || []);
        setAuditLogs(data.auditLogs || []);
        setAnalytics(data.analytics || null);
      } catch {
        setSaveError('Network error while loading records from database. Please click Refresh.');
      }
    },
    [setAdminToken]
  );

  useEffect(() => {
    if (adminToken) {
      void loadOverview(adminToken);
    }
  }, [adminToken, loadOverview]);

  async function handleBootstrapSubmit(e) {
    e.preventDefault();
    setAuthError(null);
    if (passcode.trim().length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(json.error || 'Could not claim admin passcode.');
        return;
      }
      setPasscode('');
      setConfirmPasscode('');
      setAdminToken(json.adminToken);
      setAuthStatus({ configured: true, needsBootstrap: false, source: 'claimed' });
    } catch {
      setAuthError('Network error while setting up Master Admin access.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode, otp: mfaOtp }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.mfaRequired) setNeedsMfaPrompt(true);
        setAuthError(json.error || 'Invalid passcode.');
        return;
      }
      setPasscode('');
      setMfaOtp('');
      setAdminToken(json.adminToken);
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSaveConfig(e) {
    e.preventDefault();
    if (!adminToken || !config) return;
    setSaving(true);
    setSaveMessage(null);
    setSaveError(null);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(config),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Failed to update workshop configuration.');
        return;
      }
      setConfig(json.webinarConfig);
      setSaveMessage(
        'Saved! Live landing page, checkout pricing, and Student LMS Portal schedule updated immediately.'
      );
    } catch {
      setSaveError('Network error while saving settings.');
    } finally {
      setSaving(false);
    }
  }

  async function handleResendEmail(registrationId) {
    if (!adminToken) return;
    setSaveMessage(null);
    setSaveError(null);
    try {
      const res = await fetch('/api/admin/resend-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ registrationId }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not re-dispatch confirmation email.');
        return;
      }
      setSaveMessage('Confirmation email re-dispatched and logged.');
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while resending email.');
    }
  }

  async function handleRefund(registrationId) {
    if (!adminToken) return;
    setSaveMessage(null);
    setSaveError(null);
    try {
      const res = await fetch('/api/admin/payments/refund', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ registrationId, reason: 'Refunded by Master Admin' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not process refund.');
        return;
      }
      setSaveMessage(`Refund issued (${json.refundId}) & enrollment/certificate revoked.`);
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while processing refund.');
    }
  }

  async function handleCreateFaculty(e) {
    e.preventDefault();
    if (!adminToken) return;
    setSaveError(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/admin/faculty', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          fullName: newFacultyName,
          email: newFacultyEmail,
          password: newFacultyPassword,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not create faculty account.');
        return;
      }
      setNewFacultyName('');
      setNewFacultyEmail('');
      setNewFacultyPassword('');
      setSaveMessage(`Faculty account created for ${json.facultyAccount.email}.`);
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while creating faculty account.');
    }
  }

  async function handleCreateCourse(e) {
    e.preventDefault();
    if (!adminToken) return;
    setSaveError(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/admin/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          title: newCourseTitle,
          slug: newCourseSlug,
          priceInr: Number(newCoursePrice) || 9,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not create course.');
        return;
      }
      setNewCourseTitle('');
      setNewCourseSlug('');
      setSaveMessage(`Course created: ${json.course.title}`);
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while creating course.');
    }
  }

  async function handleUploadMaterial(e) {
    e.preventDefault();
    if (!adminToken || !matFile) return;
    setSaveError(null);
    setSaveMessage(null);
    const form = new FormData();
    form.append('title', matTitle || matFile.name);
    form.append('file', matFile);
    try {
      const res = await fetch('/api/lms/materials', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: form,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Material upload failed.');
        return;
      }
      setMatTitle('');
      setMatFile(null);
      setSaveMessage(`Uploaded LMS material: ${json.material.fileName}`);
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while uploading learning material.');
    }
  }

  async function handleToggleCertRevoke(cert) {
    if (!adminToken) return;
    setSaveError(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/admin/certificates/revoke', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          credentialCode: cert.credentialCode,
          revoked: !cert.revoked,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not update certificate status.');
        return;
      }
      setSaveMessage(`Certificate ${cert.credentialCode} updated.`);
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while updating certificate status.');
    }
  }

  async function handleInitMfa() {
    if (!adminToken) return;
    setSaveError(null);
    try {
      const res = await fetch('/api/admin/mfa/setup', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'Could not initialize MFA setup.');
        return;
      }
      setMfaSetupInfo(json);
    } catch {
      setSaveError('Network error while initializing MFA.');
    }
  }

  async function handleToggleMfa(action) {
    if (!adminToken) return;
    setSaveError(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/admin/mfa/toggle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ action, otp: mfaVerifyCode }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError(json.error || 'MFA verification failed.');
        return;
      }
      setMfaVerifyCode('');
      setSaveMessage(`Admin TOTP MFA ${json.mfaEnabled ? 'enabled' : 'disabled'}.`);
      setAuthStatus((prev) => (prev ? { ...prev, mfaEnabled: json.mfaEnabled } : prev));
      void loadOverview(adminToken);
    } catch {
      setSaveError('Network error while updating MFA settings.');
    }
  }

  function formatSubmittedAt(iso) {
    if (!iso) return '—';
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return String(iso);
    return parsed.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  function handleExportCsv() {
    const headers = [
      'BookingCode',
      'SubmittedAt',
      'FullName',
      'Email',
      'Mobile',
      'Age',
      'Profession',
      'Background',
      'Day',
      'AmountINR',
      'Status',
      'OrderID',
      'PaymentID',
      'FailureReason',
    ];
    const rows = registrations.map((r) => [
      r.registrationCode || '',
      `"${formatSubmittedAt(r.createdAtIso)}"`,
      `"${String(r.fullName || '').replace(/"/g, '""')}"`,
      r.email || '',
      r.mobile ? `+91${r.mobile}` : '',
      r.ageGroup || '',
      `"${String(r.currentStatus || '').replace(/"/g, '""')}"`,
      `"${String(r.background || '').replace(/"/g, '""')}"`,
      r.selectedSessionDay || '',
      r.amountInr ?? '',
      r.paymentStatus || '',
      r.razorpayOrderId || '',
      r.razorpayPaymentId || '',
      `"${String(r.failureReason || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autoneural-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!adminToken) {
    const needsSetup = authStatus?.needsBootstrap ?? false;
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
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Shield className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
              Master Admin Control
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
              {needsSetup ? 'Set Master Admin Passcode' : 'Master Admin Sign-In'}
            </h1>
            <p className="text-sm text-[#4B5563]">
              {needsSetup
                ? 'First-run setup: create a secure Master Admin passcode to manage workshop dates, timings, pricing, and student registrations.'
                : 'Enter your Master Admin passcode to manage live dates, timings, pricing, and bookings.'}
            </p>
          </div>

          <form
            onSubmit={needsSetup ? handleBootstrapSubmit : handleLoginSubmit}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4"
          >
            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#2563EB]"
              >
                {authError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                {needsSetup ? 'Create Admin Passcode (min 6 characters)' : 'Admin Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={6}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium focus:border-[#111318] focus:outline-none"
              />
            </div>

            {needsSetup && (
              <div>
                <label
                  htmlFor="admin-passcode-confirm"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Confirm Admin Passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Re-enter passcode"
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium focus:border-[#111318] focus:outline-none"
                />
              </div>
            )}

            {!needsSetup && needsMfaPrompt && (
              <div>
                <label
                  htmlFor="admin-mfa-otp"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Authenticator MFA Code (6 digits)
                </label>
                <input
                  id="admin-mfa-otp"
                  type="text"
                  inputMode="numeric"
                  value={mfaOtp}
                  onChange={(e) => setMfaOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 font-mono text-sm font-bold focus:border-[#111318] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#111318] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {authLoading
                ? 'Verifying...'
                : needsSetup
                  ? 'Claim Admin Access & Continue'
                  : 'Unlock Master Admin Panel'}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111318]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Public Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const totalSubmissions = analytics?.totalRegistrations ?? registrations.length;
  const confirmedCount = analytics?.confirmedSeats ?? registrations.filter((r) => r.paymentStatus === 'confirmed').length;
  const pendingCount = analytics?.pendingOrders ?? registrations.filter((r) => r.paymentStatus === 'pending').length;
  const failedCount = analytics?.failedPayments ?? registrations.filter((r) => r.paymentStatus === 'failed').length;
  const totalRevenueInr =
    analytics?.verifiedRevenueInr ??
    registrations.filter((r) => r.paymentStatus === 'confirmed').reduce((sum, r) => sum + (Number(r.amountInr) || 0), 0);

  const filteredRegs = registrations.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.paymentStatus === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      String(r.fullName || '').toLowerCase().includes(q) ||
      String(r.email || '').toLowerCase().includes(q) ||
      String(r.registrationCode || '').toLowerCase().includes(q) ||
      String(r.mobile || '').includes(q) ||
      String(r.currentStatus || '').toLowerCase().includes(q) ||
      String(r.ageGroup || '').toLowerCase().includes(q) ||
      String(r.razorpayOrderId || '').toLowerCase().includes(q) ||
      String(r.razorpayPaymentId || '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const adminTabs = [
    { id: 'registrations', label: `Form Submissions (${registrations.length})`, icon: Users },
    { id: 'settings', label: 'Time, Date & Price', icon: Settings },
    { id: 'payments', label: `Transactions (${transactions.length})`, icon: CreditCard },
    { id: 'academic', label: 'Courses, Faculty & LMS', icon: BookOpen },
    { id: 'emails', label: `Mail & Support (${emailLogs.length})`, icon: Mail },
    { id: 'security', label: 'Security & Audit Logs', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F9] text-[#111318]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural Institute of Technology"
                className="h-8 w-auto"
              />
            </Link>
            <span className="rounded-md bg-[#111318] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Master Admin · Django
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#111318] hover:bg-[#F8F8F9]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={() => void loadOverview(adminToken)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#4B5563] hover:text-[#111318] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setAdminToken(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-2 text-xs font-bold text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('registrations')}
            className="text-left rounded-2xl border border-[#2563EB]/30 bg-white p-5 hover:border-[#2563EB] transition-colors cursor-pointer"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Total Form Submissions
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              {totalSubmissions}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#6B7280]">
              {confirmedCount} confirmed · {pendingCount} pending · {failedCount} failed
            </div>
          </button>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Confirmed Seats
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              {confirmedCount}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Verified Revenue
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              ₹{formatInrNumber(totalRevenueInr)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Active Offer Price
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#2563EB] tabular-nums">
              ₹{config?.offerPriceInr ?? 9}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-3">
          {adminTabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>

        {saveMessage && (
          <div className="flex items-center gap-2 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs sm:text-sm font-bold text-[#111318]">
            <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            {saveMessage}
          </div>
        )}

        {saveError && (
          <div className="rounded-xl border border-[#2563EB] bg-[#EFF6FF] px-4 py-3 text-xs sm:text-sm font-bold text-[#2563EB]">
            {saveError}
          </div>
        )}

        {/* TAB 1: SETTINGS */}
        {activeTab === 'settings' && config && (
          <form
            onSubmit={handleSaveConfig}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3F4F6]">
              <div>
                <h1 className="font-display text-xl font-extrabold text-[#111318]">
                  Live Workshop Time, Date &amp; Price Settings
                </h1>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Changes sync instantaneously to the Landing Page, Checkout Page, and Student LMS Portal.
                </p>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-bold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? 'Saving...' : 'Save Live Changes'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="cfg-offer-price" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Offer Price (INR ₹)
                </label>
                <input
                  id="cfg-offer-price"
                  type="number"
                  min={1}
                  max={50000}
                  value={config.offerPriceInr}
                  onChange={(e) => setConfig({ ...config, offerPriceInr: Number(e.target.value) || 0 })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>

              <div>
                <label htmlFor="cfg-original-price" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Original Strike-Through Price (INR ₹)
                </label>
                <input
                  id="cfg-original-price"
                  type="number"
                  min={1}
                  max={200000}
                  value={config.originalPriceInr}
                  onChange={(e) => setConfig({ ...config, originalPriceInr: Number(e.target.value) || 0 })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>

              <div>
                <label htmlFor="cfg-gst-label" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Tax Suffix Label (e.g. + GST)
                </label>
                <input
                  id="cfg-gst-label"
                  type="text"
                  value={config.gstLabel}
                  onChange={(e) => setConfig({ ...config, gstLabel: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <label htmlFor="cfg-sat-date" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Saturday Session Date
                </label>
                <input
                  id="cfg-sat-date"
                  type="text"
                  value={config.saturdayDate}
                  onChange={(e) => setConfig({ ...config, saturdayDate: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label htmlFor="cfg-sun-date" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Sunday Session Date
                </label>
                <input
                  id="cfg-sun-date"
                  type="text"
                  value={config.sundayDate}
                  onChange={(e) => setConfig({ ...config, sundayDate: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label htmlFor="cfg-time" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Start Time (IST)
                </label>
                <input
                  id="cfg-time"
                  type="text"
                  value={config.scheduleTime}
                  onChange={(e) => setConfig({ ...config, scheduleTime: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label htmlFor="cfg-duration" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Session Duration
                </label>
                <input
                  id="cfg-duration"
                  type="text"
                  value={config.durationLabel}
                  onChange={(e) => setConfig({ ...config, durationLabel: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="cfg-title" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Workshop Title (Portal &amp; Emails)
                </label>
                <input
                  id="cfg-title"
                  type="text"
                  value={config.title}
                  onChange={(e) => setConfig({ ...config, title: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label htmlFor="cfg-platform" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Meeting Platform &amp; Offer Status
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    id="cfg-platform"
                    type="text"
                    value={config.meetingPlatform}
                    onChange={(e) => setConfig({ ...config, meetingPlatform: e.target.value })}
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                  />
                  <select
                    aria-label="Offer status"
                    value={config.offerStatus}
                    onChange={(e) => setConfig({ ...config, offerStatus: e.target.value })}
                    className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm font-bold"
                  >
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#F3F4F6]">
              <div>
                <label htmlFor="cfg-join-url" className="block text-xs font-bold text-[#111318] mb-1.5">
                  Live Session Joining Link (HTTPS)
                </label>
                <input
                  id="cfg-join-url"
                  type="url"
                  value={config.liveJoinUrl}
                  onChange={(e) => setConfig({ ...config, liveJoinUrl: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-mono"
                />
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] px-4 py-3 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.showJoiningLink}
                    onChange={(e) => setConfig({ ...config, showJoiningLink: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  <span className="text-xs font-bold text-[#111318]">
                    Reveal clickable Join Button inside Student LMS Portal now
                  </span>
                </label>
              </div>
            </div>
          </form>
        )}

        {/* TAB 1: FORM SUBMISSIONS / REGISTRATIONS */}
        {activeTab === 'registrations' && (
          <div className="rounded-3xl border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="px-5 pt-5 pb-3 border-b border-[#F3F4F6] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="font-display text-lg font-extrabold text-[#111318]">
                  Submitted Form Entries ({filteredRegs.length} of {registrations.length})
                </h1>
                <p className="text-xs text-[#6B7280]">
                  Every booking form submission (confirmed, pending checkout, and cancelled) is stored in the database and displayed here.
                </p>
              </div>
            </div>

            <div className="p-5 border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, phone, profession, code..."
                  className="w-full rounded-xl border border-[#D1D5DB] pl-9 pr-3 py-2 text-xs font-medium"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter registrations by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-bold"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed / Cancelled</option>
                  <option value="refunded">Refunded</option>
                </select>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8F8F9] border-b border-[#E5E7EB] text-[#6B7280] uppercase">
                  <tr>
                    <th className="px-4 py-3 font-bold">Booking &amp; Time</th>
                    <th className="px-4 py-3 font-bold">Student Details</th>
                    <th className="px-4 py-3 font-bold">Age &amp; Profession</th>
                    <th className="px-4 py-3 font-bold">Slot</th>
                    <th className="px-4 py-3 font-bold">Payment Details</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {filteredRegs.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-[#6B7280] font-semibold">
                        No registrations matching current filters.
                      </td>
                    </tr>
                  ) : (
                    filteredRegs.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8F8F9] align-top">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-mono font-bold text-[#111318]">
                            {r.registrationCode}
                          </div>
                          <div className="text-[11px] text-[#6B7280] tabular-nums mt-0.5">
                            {formatSubmittedAt(r.createdAtIso)}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#111318]">{r.fullName}</div>
                          <div className="text-[#4B5563]">{r.email}</div>
                          <div className="text-[#6B7280] font-mono text-[11px]">
                            +91 {r.mobile}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-[#111318]">
                            {r.currentStatus || '—'}
                          </div>
                          <div className="text-[11px] text-[#6B7280]">
                            Age: {r.ageGroup || '—'}
                          </div>
                          {r.background && (
                            <div className="text-[11px] text-[#4B5563] mt-0.5 max-w-[200px]">
                              {r.background}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 font-semibold whitespace-nowrap">
                          {r.selectedSessionDay}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#111318] tabular-nums">
                            ₹{r.amountInr}
                          </div>
                          <div className="font-mono text-[10px] text-[#6B7280]">
                            Order: {r.razorpayOrderId || '—'}
                          </div>
                          {r.razorpayPaymentId && (
                            <div className="font-mono text-[10px] text-emerald-700 font-semibold">
                              Pay: {r.razorpayPaymentId}
                            </div>
                          )}
                          {r.failureReason && (
                            <div className="text-[10px] text-rose-700 font-semibold mt-0.5 max-w-[190px]">
                              {r.failureReason}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 font-bold uppercase text-[10px] ${
                              r.paymentStatus === 'confirmed'
                                ? 'bg-emerald-600 text-white'
                                : r.paymentStatus === 'failed' || r.paymentStatus === 'refunded'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {r.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleResendEmail(r.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 font-bold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
                            >
                              <Send className="h-3 w-3" aria-hidden="true" />
                              Resend Mail
                            </button>
                            {r.paymentStatus === 'confirmed' && (
                              <button
                                type="button"
                                onClick={() => void handleRefund(r.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 font-bold text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer whitespace-nowrap"
                              >
                                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                                Refund
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PAYMENTS & ANALYTICS */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            {analytics && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs">
                  <div className="font-bold text-[#6B7280]">Saturday Batch</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#111318]">
                    {analytics.saturdayCohortCount}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs">
                  <div className="font-bold text-[#6B7280]">Sunday Batch</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#111318]">
                    {analytics.sundayCohortCount}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs">
                  <div className="font-bold text-[#6B7280]">Pending Orders</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#4B5563]">
                    {analytics.pendingOrders}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs">
                  <div className="font-bold text-[#6B7280]">Refunded / Failed</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#2563EB]">
                    {analytics.refundedPayments} / {analytics.failedPayments}
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-[#E5E7EB] bg-white overflow-hidden">
              <div className="p-5 border-b border-[#E5E7EB] font-display text-base font-extrabold">
                Razorpay Transaction Ledger ({transactions.length})
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8F8F9] border-b border-[#E5E7EB] text-[#6B7280] uppercase">
                    <tr>
                      <th className="px-4 py-3 font-bold">Order ID</th>
                      <th className="px-4 py-3 font-bold">Payment / Refund ID</th>
                      <th className="px-4 py-3 font-bold">Amount</th>
                      <th className="px-4 py-3 font-bold">Status</th>
                      <th className="px-4 py-3 font-bold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td className="px-4 py-3 font-mono font-bold">{tx.razorpayOrderId}</td>
                        <td className="px-4 py-3 font-mono text-[#4B5563]">
                          {tx.razorpayRefundId || tx.razorpayPaymentId || '—'}
                        </td>
                        <td className="px-4 py-3 font-bold tabular-nums">
                          ₹{(tx.amountPaise || 0) / 100} {tx.currency}
                        </td>
                        <td className="px-4 py-3 font-bold uppercase text-[#2563EB]">{tx.status}</td>
                        <td className="px-4 py-3 text-[#4B5563]">{tx.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: COURSES, FACULTY, LMS MATERIALS & CERTIFICATES */}
        {activeTab === 'academic' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateFaculty}
              className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4"
            >
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <UserPlus className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Create Faculty Account ({facultyAccounts.length})
              </div>
              <input
                type="text"
                required
                value={newFacultyName}
                onChange={(e) => setNewFacultyName(e.target.value)}
                placeholder="Faculty full name"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
              <input
                type="email"
                required
                value={newFacultyEmail}
                onChange={(e) => setNewFacultyEmail(e.target.value)}
                placeholder="faculty@autoneural.in"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                value={newFacultyPassword}
                onChange={(e) => setNewFacultyPassword(e.target.value)}
                placeholder="Temporary password (min 6 chars)"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Provision Faculty Login
              </button>
              {facultyAccounts.length > 0 && (
                <div className="pt-2 space-y-1.5 text-xs">
                  {facultyAccounts.map((f) => (
                    <div key={f.id} className="flex justify-between rounded-lg bg-[#F8F8F9] px-3 py-2">
                      <span className="font-bold">{f.fullName}</span>
                      <span className="text-[#4B5563]">{f.email}</span>
                    </div>
                  ))}
                </div>
              )}
            </form>

            <form
              onSubmit={handleCreateCourse}
              className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4"
            >
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <BookOpen className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Courses ({courses.length})
              </div>
              <input
                type="text"
                required
                value={newCourseTitle}
                onChange={(e) => setNewCourseTitle(e.target.value)}
                placeholder="Course title"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newCourseSlug}
                  onChange={(e) => setNewCourseSlug(e.target.value)}
                  placeholder="slug-name"
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm font-mono"
                />
                <input
                  type="number"
                  min={1}
                  value={newCoursePrice}
                  onChange={(e) => setNewCoursePrice(e.target.value)}
                  placeholder="Price INR"
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Add Course
              </button>
              <div className="pt-2 space-y-1.5 text-xs">
                {courses.map((c) => (
                  <div key={c.id} className="flex justify-between rounded-lg bg-[#F8F8F9] px-3 py-2">
                    <span className="font-bold">{c.title}</span>
                    <span className="font-mono text-[#2563EB]">₹{c.priceInr}</span>
                  </div>
                ))}
              </div>
            </form>

            <form
              onSubmit={handleUploadMaterial}
              className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4"
            >
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <Upload className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Upload Learning Material ({materials.length})
              </div>
              <input
                type="text"
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                placeholder="Resource title (e.g. Prompt Playbook PDF)"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
              <input
                type="file"
                required
                accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.json,.csv"
                onChange={(e) => setMatFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Upload Safe LMS File
              </button>
            </form>

            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <Award className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Issued Certificates ({certificates.length})
              </div>
              {certificates.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No certificates issued yet.</p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {certificates.map((cert, idx) => (
                    <div
                      key={cert.id || cert.credentialCode || idx}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#F8F8F9] px-3 py-2 text-xs"
                    >
                      <div>
                        <div className="font-bold">{cert.holderName}</div>
                        <div className="font-mono text-[#6B7280]">{cert.credentialCode}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleToggleCertRevoke(cert)}
                        className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 font-bold text-[#2563EB] cursor-pointer"
                      >
                        {cert.revoked ? 'Restore' : 'Revoke'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: EMAILS & SUPPORT */}
        {activeTab === 'emails' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-extrabold text-[#111318]">
                <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Dispatched Confirmation Emails
              </div>
              {emailLogs.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No confirmation emails sent yet.</p>
              ) : (
                <div className="space-y-3">
                  {emailLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-[#111318]">{log.toEmail}</span>
                        <span className="font-mono text-[#2563EB]">{log.registrationCode}</span>
                      </div>
                      <div className="font-semibold text-[#374151]">{log.subject}</div>
                      <div className="text-[#6B7280] flex items-center gap-2">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {log.sessionDay} · {log.sessionDateLabel} · {log.sessionTimeLabel}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="font-display text-base font-extrabold text-[#111318]">
                Student LMS Support Questions ({supportTickets.length})
              </div>
              {supportTickets.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No student questions submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {supportTickets.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{t.studentName}</span>
                        <span className="text-[#2563EB] uppercase">{t.status}</span>
                      </div>
                      <div className="text-[#6B7280]">{t.studentEmail}</div>
                      <div className="font-semibold text-[#111318] pt-1">{t.topic}</div>
                      <p className="text-[#374151]">{t.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: SECURITY, MFA & AUDIT LOGS */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <KeyRound className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Administrator TOTP MFA
              </div>
              <p className="text-xs text-[#4B5563]">
                Enable two-factor authenticator verification (Google Authenticator / 1Password) for Master Admin sign-in.
              </p>
              <div className="rounded-xl bg-[#F8F8F9] p-3 text-xs font-bold">
                Current Status:{' '}
                <span className="text-[#2563EB]">
                  {authStatus?.mfaEnabled ? 'MFA ENABLED' : 'MFA OPTIONAL / DISABLED'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => void handleInitMfa()}
                className="rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Generate / View TOTP Secret
              </button>

              {mfaSetupInfo && (
                <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/40 p-4 space-y-2.5 text-xs">
                  <div className="font-bold">TOTP Secret Key:</div>
                  <div className="font-mono font-extrabold text-[#111318] break-all">
                    {mfaSetupInfo.secret}
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={mfaVerifyCode}
                    onChange={(e) => setMfaVerifyCode(e.target.value)}
                    placeholder="Enter 6-digit code from authenticator"
                    className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3 py-2 font-mono text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => void handleToggleMfa('enable')}
                      className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                    >
                      Verify &amp; Enable MFA
                    </button>
                    {authStatus?.mfaEnabled && (
                      <button
                        type="button"
                        onClick={() => void handleToggleMfa('disable')}
                        className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold text-[#111318] cursor-pointer"
                      >
                        Disable MFA
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <Activity className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Financial &amp; Administrative Audit Log ({auditLogs.length})
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] p-3 text-xs flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#2563EB]">{log.action}</span>
                      <span className="ml-2 text-[#4B5563]">
                        {log.actorRole} · {log.actorEmail || 'system'}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#6B7280]">
                      {log.targetType} {log.targetId}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

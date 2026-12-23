'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  LogOut,
  RefreshCw,
  Upload,
  Users,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import { BRAND_LOGO_URL } from '@/data/webinarData';

export function FacultyDashboard() {
  const { facultyToken, setFacultyToken } = useAppSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [overview, setOverview] = useState(null);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);

  const [gradeInputs, setGradeInputs] = useState({});
  const [matTitle, setMatTitle] = useState('');
  const [matFile, setMatFile] = useState(null);

  const loadFacultyOverview = useCallback(
    async (token) => {
      try {
        const res = await fetch('/api/faculty/overview', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (!res.ok) {
          setFacultyToken(null);
          return;
        }
        const json = await res.json().catch(() => null);
        if (json) setOverview(json);
      } catch {
        setError('Network error while loading faculty dashboard. Please click Refresh.');
      }
    },
    [setFacultyToken]
  );

  useEffect(() => {
    if (facultyToken) {
      void loadFacultyOverview(facultyToken);
    }
  }, [facultyToken, loadFacultyOverview]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(json.error || 'Invalid credentials.');
        return;
      }
      if (json.user?.role !== 'FACULTY' && json.user?.role !== 'ADMIN') {
        setAuthError('Faculty or Admin role required.');
        return;
      }
      setPassword('');
      setFacultyToken(json.token);
    } catch {
      setAuthError('Network error while signing in to Faculty Portal.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleMarkAttendance(registrationId, statusVal) {
    if (!facultyToken) return;
    setNotice(null);
    setError(null);
    try {
      const res = await fetch('/api/faculty/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${facultyToken}`,
        },
        body: JSON.stringify({
          registrationId,
          status: statusVal,
          completionPercent: statusVal === 'present' ? 100 : 0,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'Failed to mark attendance.');
        return;
      }
      setNotice('Attendance recorded and synced to student LMS progress.');
      void loadFacultyOverview(facultyToken);
    } catch {
      setError('Network error while recording attendance.');
    }
  }

  async function handleGradeSubmission(submissionId) {
    if (!facultyToken) return;
    const entry = gradeInputs[submissionId] || { score: 90, feedback: 'Great practical build!' };
    setNotice(null);
    setError(null);
    try {
      const res = await fetch('/api/faculty/grade', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${facultyToken}`,
        },
        body: JSON.stringify({
          submissionId,
          score: Number(entry.score),
          facultyFeedback: entry.feedback,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'Failed to grade submission.');
        return;
      }
      setNotice('Submission graded and feedback published to student.');
      void loadFacultyOverview(facultyToken);
    } catch {
      setError('Network error while publishing grade.');
    }
  }

  async function handleUploadMaterial(e) {
    e.preventDefault();
    if (!facultyToken || !matFile) return;
    setNotice(null);
    setError(null);
    const form = new FormData();
    form.append('title', matTitle || matFile.name);
    form.append('file', matFile);
    try {
      const res = await fetch('/api/lms/materials', {
        method: 'POST',
        headers: { Authorization: `Bearer ${facultyToken}` },
        body: form,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'File upload failed.');
        return;
      }
      setMatTitle('');
      setMatFile(null);
      setNotice(`Uploaded learning material: ${json.material.fileName}`);
      void loadFacultyOverview(facultyToken);
    } catch {
      setError('Network error while uploading learning material.');
    }
  }

  if (!facultyToken) {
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
              Faculty Mentor Portal
            </h1>
            <p className="text-sm text-[#4B5563]">
              Sign in with your AutoNeural Faculty email and password to mark attendance, review projects, and upload materials.
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4"
          >
            {authError && (
              <div className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#2563EB]">
                {authError}
              </div>
            )}
            <div>
              <label htmlFor="faculty-email" className="block text-xs font-bold text-[#111318] mb-1.5">Faculty Email</label>
              <input
                id="faculty-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mentor@autoneural.in"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="faculty-password" className="block text-xs font-bold text-[#111318] mb-1.5">Password</label>
              <input
                id="faculty-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#111318] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#2563EB] cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {authLoading ? 'Signing In...' : 'Sign In to Faculty Desk'}
            </button>
            <div className="pt-2 text-center">
              <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F8F9] text-[#111318]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img src={BRAND_LOGO_URL} alt="AutoNeural Institute of Technology" className="h-8 w-auto" />
            </Link>
            <span className="rounded-md bg-[#2563EB] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Faculty Workbench
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadFacultyOverview(facultyToken)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#4B5563] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setFacultyToken(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-2 text-xs font-bold text-[#2563EB] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {notice && (
          <div className="flex items-center gap-2 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs font-bold">
            <CheckCircle2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            {notice}
          </div>
        )}
        {error && (
          <div className="rounded-xl border border-[#2563EB] bg-[#EFF6FF] px-4 py-3 text-xs font-bold text-[#2563EB]">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Confirmed Students + Attendance */}
          <div className="lg:col-span-7 rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-extrabold">
              <Users className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Confirmed Cohort Students ({overview?.students?.length || 0})
            </div>
            {!overview?.students?.length ? (
              <p className="text-xs text-[#6B7280]">No confirmed students yet.</p>
            ) : (
              <div className="space-y-2.5">
                {overview.students.map((st) => (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-3.5 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#111318]">{st.fullName}</div>
                      <div className="text-[#6B7280]">
                        {st.registrationCode} · {st.selectedSessionDay} · {st.email}
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleMarkAttendance(st.id, 'present')}
                        className="rounded-lg bg-[#111318] px-3 py-1.5 font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                      >
                        Mark Present
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleMarkAttendance(st.id, 'absent')}
                        className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 font-bold text-[#4B5563] cursor-pointer"
                      >
                        Absent
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upload Material */}
          <form
            onSubmit={handleUploadMaterial}
            className="lg:col-span-5 rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4 self-start"
          >
            <div className="flex items-center gap-2 font-display text-base font-extrabold">
              <Upload className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Upload Course Material ({overview?.materials?.length || 0})
            </div>
            <div>
              <label htmlFor="faculty-mat-title" className="sr-only">Document title</label>
              <input
                id="faculty-mat-title"
                type="text"
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                placeholder="Document title (PDF, Image, CSV, JSON)"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="faculty-mat-file" className="sr-only">Choose file</label>
              <input
                id="faculty-mat-file"
                type="file"
                required
                accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.json,.csv"
                onChange={(e) => setMatFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#2563EB] px-4 py-3 text-xs font-bold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Upload Material to Student LMS
            </button>
          </form>
        </div>

        {/* Assignment Submissions Grading */}
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-base font-extrabold">
            <ClipboardCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            Student Project Submissions ({overview?.submissions?.length || 0})
          </div>
          {!overview?.submissions?.length ? (
            <p className="text-xs text-[#6B7280]">No student project submissions waiting for review.</p>
          ) : (
            <div className="space-y-3">
              {overview.submissions.map((sub) => {
                const current = gradeInputs[sub.id] || {
                  score: sub.score ?? 90,
                  feedback: sub.facultyFeedback || '',
                };
                return (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4 space-y-3 text-xs"
                  >
                    <div className="flex flex-wrap justify-between gap-2 font-bold">
                      <span>
                        {sub.studentName} · {sub.assignmentTitle}
                      </span>
                      <span className="text-[#2563EB] uppercase">{sub.status}</span>
                    </div>
                    <p className="text-[#374151]">{sub.notes}</p>
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="number"
                        aria-label={`Score for ${sub.studentName}`}
                        min={0}
                        max={100}
                        value={current.score}
                        onChange={(e) =>
                          setGradeInputs({
                            ...gradeInputs,
                            [sub.id]: { ...current, score: e.target.value },
                          })
                        }
                        className="w-24 rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 font-bold"
                      />
                      <input
                        type="text"
                        aria-label={`Mentor feedback for ${sub.studentName}`}
                        value={current.feedback}
                        onChange={(e) =>
                          setGradeInputs({
                            ...gradeInputs,
                            [sub.id]: { ...current, feedback: e.target.value },
                          })
                        }
                        placeholder="Mentor feedback..."
                        className="flex-1 min-w-[200px] rounded-lg border border-[#D1D5DB] bg-white px-3 py-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => void handleGradeSubmission(sub.id)}
                        className="rounded-lg bg-[#111318] px-4 py-1.5 font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                      >
                        Publish Grade
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

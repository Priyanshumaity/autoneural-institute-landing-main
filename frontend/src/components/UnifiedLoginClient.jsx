'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock } from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import { BRAND_LOGO_URL } from '@/data/webinarData';

export function UnifiedLoginClient() {
  const router = useRouter();
  const { setPortalToken, setFacultyToken, setAdminToken } = useAppSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || `Sign-in failed (HTTP ${res.status}). Please try again.`);
        return;
      }

      const role = json.user?.role;
      if (role === 'ADMIN') {
        setAdminToken(json.token);
        router.push('/admin');
      } else if (role === 'FACULTY') {
        setFacultyToken(json.token);
        router.push('/faculty');
      } else {
        setPortalToken(json.token);
        router.push('/student');
      }
    } catch {
      setError('Network error during login.');
    } finally {
      setLoading(false);
    }
  }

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
            AutoNeural Platform Sign-In
          </h1>
          <p className="text-sm text-[#4B5563]">
            Unified role-based login for Students, Faculty Mentors, and Administrators.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4"
        >
          {error && (
            <div className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#2563EB]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-bold text-[#111318] mb-1.5">
              Registered Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-bold text-[#111318] mb-1.5">
              Password
            </label>
            <input
              id="auth-password"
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
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-xs font-semibold text-[#4B5563]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#111318]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Website
            </Link>
            <Link href="/student" className="text-[#2563EB] hover:underline font-bold">
              Student Booking Code Login →
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

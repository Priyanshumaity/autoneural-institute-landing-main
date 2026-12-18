# AIT Platform Architecture

## Split Stack Overview

- **Frontend (`/frontend/`)**: Next.js 16 App Router written strictly in **JavaScript & React JSX** (`.js` / `.jsx`). Zero TypeScript, zero Express/Node API routes. All `/api/*` and `/media/*` requests are proxied via `next.config.js` rewrites to the Django backend (`127.0.0.1:8001`).
- **Backend (`/backend/`)**: Python 3.11 + Django 5.1 + Django REST Framework. Owns all authentication, RBAC, Razorpay order creation & HMAC signature/webhook verification, LMS content storage, assessments, attendance, certificates, notifications, and audit logs.

## Directory Layout

- `frontend/src/app/`: Next.js App Router pages (`(public)/`, `(auth)/login/`, `admin/`, `student/`, `portal/`, `faculty/`)
- `frontend/src/components/`: Pure React JSX UI modules
- `frontend/src/services/apiClient.js`: Centralized HTTP client attaching Bearer tokens
- `backend/config/`: Django settings, URL routing (`APPEND_SLASH = False`), WSGI/ASGI entrypoints
- `backend/common/`: Token authentication, RBAC permissions, login rate throttling, file/URL validators, audit logger
- `backend/apps/`: Modular Django apps (`accounts`, `students`, `admissions`, `courses`, `faculty`, `lms`, `payments`, `assessments`, `attendance`, `certificates`, `notifications`)

## Security Controls

1. **Server-Authoritative Pricing & Razorpay**: Order amounts, currency (`INR`), HMAC-SHA256 verification, and raw-body idempotent webhook processing happen strictly in Django.
2. **RBAC & Student Isolation**: Role enforcement (`ADMIN`, `FACULTY`, `STUDENT`) on every protected endpoint; students can only query and mutate their own profile, attendance, submissions, support tickets, and protected LMS media streams.
3. **Admin MFA & Rate Limiting**: Scoped login throttling (`LoginRateThrottle`) plus TOTP MFA setup/verification (`pyotp`) for privileged admins.
4. **Audit Trail**: Every financial event, refund, config edit, role login, certificate revocation, and material upload creates an immutable `AuditLog` entry.

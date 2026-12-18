# AIT Platform REST API Reference (Django + DRF)

All endpoints are served by Django at `/api/*` (proxied seamlessly from Next.js port `3000` to Django `127.0.0.1:8001`).

## Health & Public Bootstrap
- `GET /api/health` — Backend readiness probe
- `GET /api/public/bootstrap` — Public webinar configuration, mentor roster, bonuses, and server timestamp

## Authentication & Accounts
- `POST /api/auth/login` — Unified email + password login (`STUDENT`, `FACULTY`, `ADMIN`, optional `mfaCode`)
- `POST /api/auth/logout` — Revoke active Bearer token
- `GET /api/admin/auth-status` — Check whether admin account has been initialized
- `POST /api/admin/bootstrap` — One-time admin initialization
- `POST /api/admin/login` — Admin login with optional TOTP MFA verification
- `GET /api/admin/mfa/setup` & `POST /api/admin/mfa/verify` — Admin TOTP QR secret & activation/toggle

## Payments & Razorpay
- `POST /api/payments/create-order` — Create server-priced Razorpay order & pending admission
- `POST /api/payments/verify` — Verify HMAC-SHA256 payment signature & confirm enrollment
- `POST /api/payments/test-authorize` — Controlled sandbox payment authorization (non-live mode only)
- `POST /api/payments/retry-order` — Generate fresh Razorpay order for failed/pending admission
- `POST /api/payments/mark-failed` — Record gateway payment failure
- `POST /api/payments/webhook` — Raw-body HMAC webhook handler with `WebhookEvent` idempotency

## Student Portal & LMS
- `POST /api/portal/login` — Student portal login (email + password or verified phone last-4)
- `GET /api/portal/me` — Student profile, LMS progress, materials, assignments, attendance, certificate
- `PATCH /api/portal/profile` — Update own profile fields
- `POST /api/portal/checklist` — Toggle onboarding checklist item
- `POST /api/portal/reschedule` — Switch weekend batch
- `POST /api/portal/support` — Submit student support ticket
- `GET /api/lms/materials` & `GET /api/lms/materials/<id>/download` — Authenticated LMS download stream
- `POST /api/assessments/submit` — Submit assignment response (`notes`, `submissionUrl`)
- `GET /api/certificates/verify/<code>` — Public certificate verification lookup

## Faculty & Admin Operations
- `GET /api/faculty/overview` — Faculty cohorts, enrollments, submissions, attendance
- `POST /api/faculty/attendance` — Mark student session attendance (`PRESENT`, `ABSENT`, `LATE`)
- `POST /api/faculty/grade` — Grade student assignment & write feedback
- `POST /api/lms/materials` — Upload LMS file/link material (Admin/Faculty)
- `GET /api/admin/overview` — Full executive analytics, admissions, transactions, LMS, certificates & audit logs
- `PATCH /api/admin/config` — Update webinar dates, seat capacity, pricing, WhatsApp/Zoom URLs
- `POST /api/admin/resend-email` — Dispatch welcome/reminder confirmation email
- `POST /api/admin/payments/refund` — Process transaction refund & update admission status
- `POST /api/admin/faculty` — Create faculty account
- `POST /api/admin/courses` — Create course module
- `POST /api/admin/certificates/revoke` — Issue or revoke student certificate

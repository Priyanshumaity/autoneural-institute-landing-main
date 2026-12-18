# AutoNeural Institute of Technology — Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: Any unmatched path in Firestore is strictly denied for both reads and writes.
2. **Admin-Only Configuration Mutations**: Only verified administrators (matching the bootstrapped admin email with `email_verified == true` or existing in `/admins/{uid}`) may create, update, or delete `/webinar_config`, `/webinar_access`, `/trainers`, `/bonuses`, or `/registrations`.
3. **Strict PII Isolation**: `/registrations/{registrationId}` and `/webinar_access/{accessId}` contain participant PII and private meeting links; both `get` and `list` are strictly restricted to `isAdmin()`. Public/unauthenticated users can never read or list registrations or private access links.
4. **Path Variable Hardening**: Every single-document `get`, `create`, `update`, and `delete` enforces `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
5. **Strict Schema & Volumetric Validation**: Every write passes a dedicated `isValid[Entity](incoming())` check validating exact allowed keys (`hasAll` + `hasOnly`), field types, string `.size()` limits, enum values, and server timestamps (`request.time`).
6. **Immutability & Terminal Protection**: `createdAt` is immutable on updates; non-admin privilege escalation on `/admins/{uid}` is strictly blocked.

## 2. The Dirty Dozen Adversarial Payloads
1. **Unverified Admin Email Spoof**: Signed-in user with `email: "maitypriyanshu998@gmail.com"` and `email_verified: false` attempts to update `/webinar_config/active` -> MUST BE `PERMISSION_DENIED`.
2. **Self-Assigned Admin Escalation**: Standard authenticated user attempts `create` on `/admins/{ownUid}` with `{ role: "super_admin" }` -> MUST BE `PERMISSION_DENIED`.
3. **PII Blanket Read Attack**: Unauthenticated or non-admin authenticated user attempts `get` on `/registrations/reg_001` -> MUST BE `PERMISSION_DENIED`.
4. **PII Collection Scrape**: Non-admin user attempts `list` on `/registrations` -> MUST BE `PERMISSION_DENIED`.
5. **Private Webinar Link Leak**: Non-admin user attempts `get` on `/webinar_access/live` -> MUST BE `PERMISSION_DENIED`.
6. **Public Price Tampering**: Non-admin user attempts `update` on `/webinar_config/active` setting `offerPriceInr: 0` -> MUST BE `PERMISSION_DENIED`.
7. **Shadow Field Injection**: Admin attempts `create` on `/webinar_config/active` with extra ghost field `isFreeOverride: true` -> MUST BE `PERMISSION_DENIED`.
8. **ID Poisoning**: Admin attempts `create` on `/trainers/invalid$$id..with..150chars` -> MUST BE `PERMISSION_DENIED`.
9. **Resource Exhaustion (1MB String)**: Admin attempts `update` on `/trainers/t1` with a 10,000-character `bioSummary` -> MUST BE `PERMISSION_DENIED`.
10. **Invalid Enum Value**: Admin attempts `update` on `/webinar_config/active` with `offerStatus: "hacked"` -> MUST BE `PERMISSION_DENIED`.
11. **Backdated Timestamp Forgery**: Admin attempts `create` on `/bonuses/b1` with client-forged `updatedAt` != `request.time` -> MUST BE `PERMISSION_DENIED`.
12. **Registration Immutability Breach**: Admin attempts `update` on `/registrations/r1` modifying immutable `createdAt` -> MUST BE `PERMISSION_DENIED`.

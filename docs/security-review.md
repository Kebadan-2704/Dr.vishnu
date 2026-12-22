# Security & Privacy Architecture Review

## 1. Threat Model & Healthcare Data Minimization

Even though this portfolio does **not** operate as an electronic medical records (EMR) system, an appointment inquiry form still collects personal contact data (name, phone number, preferred date/period, optional email). Under Indian data protection principles (DPDP Act alignment) and healthcare best practices:

- **Strict Data Minimization**:
  - Appointment inquiry accepts only `name`, `contactNumber`, `preferredDate`, `preferredTimePeriod`, optional `email`, optional non-sensitive `inquiryCategory`, and explicit `consentToContact`.
  - **Prohibited Inputs**: No Aadhaar IDs, no medical diagnostic records, no prescription lists, and no clinical/oral condition photographs are requested or accepted.
- **Zero PII in Server Logs & Analytics**:
  - `src/app/api/appointment/route.ts` never logs request payloads, patient names, phone numbers, emails, or raw client IP addresses.
  - Rate-limiting keys (`src/lib/security/rate-limit.ts`) use a salted SHA-256 hash (`RATE_LIMIT_SALT`) truncated to 16 hex characters.
- **Spam & Abuse Prevention**:
  - Hidden honeypot field (`website`) silently rejects automated bot submissions cleanly.
  - Sliding-window rate limiter caps requests per client hash (`5 requests / 10 minutes`).
  - Strict Zod schema validation runs identically on both client and server (`src/lib/validation/appointment.ts`).
- **Honest Integration Posture**:
  - When `APPOINTMENT_DELIVERY_PROVIDER` credentials (`webhook` or `resend`) are absent, `/api/appointment` refuses to fake a confirmed clinic submission and returns HTTP `503` with `status: 'PENDING_BACKEND_INTEGRATION'`, preserving complete transparency.
- **HTTP Security Headers (`next.config.ts`)**:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security` (when served over HTTPS)
  - Restrictive `Content-Security-Policy` tailored for Next.js + WebGL (`blob:` workers/shaders where needed, no arbitrary external script injection, click-to-load maps only).
- **Privacy-First Map Loading**:
  - No third-party Google Maps / OpenStreetMap iframe loads on initial page render; map embeds load strictly upon explicit user click (and only when verified coordinates are configured).

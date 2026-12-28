# Functional Regression & Security Report — Project Ascension v3.0

**Verification Date:** `2026-12-28` (`next build`, `vitest run`, `playwright test`, and `forensic-probe.mjs` executed after all final edits).

---

## 1. Governance, Forms & Security Verification

| Control Area | Verification Evidence | Result |
|---|---|---|
| **`AGENTS.md` Clinical Governance (`doctor.ts`, `clinic.ts`, `governance.ts`)** | `vitest` (`governance.test.ts` `3/3`), Playwright DOM checks on `/` and `/about` | **Pass** — zero leaked `BDS`/`MDS`/`6352`/`Dr. Vishnu Sridhar`/fabricated ratings |
| **`/api/appointment` Validation & Security** | `vitest` (`appointment-validation.test.ts` `4/4`, `appointment-api.test.ts` `5/5`) + 29-route live API probe | **Pass** — malformed JSON, invalid phone, honeypot, `<`/`>` bracket inputs return `400`; `16 KB` body limit (`413`); unconfigured backend honestly returns `503 PENDING_BACKEND_INTEGRATION`; trusted proxy IP resolution blocks raw `X-Forwarded-For` rate-limit spoofing (`429`); mocked Supabase adapter returns `202` |
| **Security Headers (`next.config.ts`)** | HTTP response header probe | **Pass** — `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, CSP with `object-src 'none'` & `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `X-Powered-By` stripped |
| **All 28 Public Routes + Bilingual Tamil Parity** | Playwright Chrome + WebKit route audit (`28/28`) & forensic Tamil probe (`14` routes) | **Pass** — HTTP `200`, `0` console/page errors, `0` broken images, full Tamil copy across Hero/Expertise/About/Clinic/Gallery/Legacy/Technology/Resources/Insights/FAQ/Appointment/Contact/Legal pages |

---

## 2. Final Automated Verification Gate Output

| Check | Outcome | Scope / Exclusions |
|---|---|---|
| `pnpm --config.verifyDepsBeforeRun=false typecheck` | **Pass (`exit 0`)** | Full repository (`tsc --noEmit`) |
| `pnpm --config.verifyDepsBeforeRun=false lint` | **Pass (`exit 0`)** | Full repository (`eslint .`, `0` warnings) |
| `pnpm --config.verifyDepsBeforeRun=false test` | **Pass (`4/4` files, `17/17` tests)** | `governance`, `appointment-validation`, `appointment-api`, `components` — zero warnings |
| `pnpm --config.verifyDepsBeforeRun=false build` | **Pass (`36/36` routes)** | Next.js `16.5.3` Turbopack static/SSG/API build |
| `npx playwright test` | **33 passed, 3 skipped, 0 failed (`31.1s`)** | Chrome (`18/18`) & WebKit (`15/15`); 3 Chrome-only responsive/screenshot/CWV tests skipped on `webkit-safari` as configured |
| `forensic-probe.mjs` | **Pass (`0` failures)** | `29` routes, `0` unused files, `0` heading skips, `0` broken images, `0/12` viewport overflow (`WebKit` passed cleanly; inline headless Edge probe detached) |

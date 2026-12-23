# Functional Regression & Content Governance Report

**Verification Scope:** Post-final-edit checks executed across Vitest (`4` files, `14` tests), Playwright E2E (`33` executed tests across Chrome and WebKit), Next.js production build (`36` routes), and live browser verification (`http://localhost:3002`).

---

## 1. Business Logic & Governance Verification (`AGENTS.md` Rules)

| Requirement | Verification Result | Evidence |
|---|---|---|
| **Central Governance Sources (`doctor.ts`, `clinic.ts`, `governance.ts`)** | **Pass** | Verified in `tests/unit/governance.test.ts` (`3/3` tests) and Playwright DOM inspection (`/` & `/about`). |
| **Unverified Credentials & Discrepancies Withheld** | **Pass** | Zero public appearance of `BDS`, `MDS`, `6352`, `2001`, `2002`, `2004`, `Sridhar`, `Aditya Dental`, `Saveetha`, or `24–25 years`. |
| **No Fabricated Quotes, Ratings, or Stock/AI Portraits** | **Pass** | `featureFlags.enablePatientFeedbackSection === false`; zero `98%` / `574 votes`; zero stock/AI doctor or clinic photos; Hero uses abstract optical reticle instrument. |
| **Honest Contact & `/api/appointment` Integration** | **Pass** | `tests/integration/appointment-api.test.ts` (`3/3` tests): validates `400 VALIDATION_ERROR` (no PII echo), `503 PENDING_BACKEND_INTEGRATION` when unconfigured, `429 RATE_LIMITED` after 5 requests / 10 min; live client validation verified in browser with zero false submission. |
| **All 28 Public Routes & SEO Endpoints Preserved** | **Pass** | All 28 routes return HTTP `200` with visible `<h1>`, 0 console errors, 0 hydration warnings; `sitemap.xml`, `robots.txt`, `opengraph-image`, JSON-LD preserved (`/specimen` marked `noindex` & omitted from `sitemap.xml`). |
| **Bilingual English / Tamil Switcher** | **Pass** | Switches header, hero, identity strip, sections, patient journey, FAQ, and footer cleanly without desktop nav wrapping. |
| **3D Bundles Behind `next/dynamic` + `IntersectionObserver` + 2D Fallback** | **Pass** | Verified in `ToothAnatomyExplorer.tsx` & `ImplantExplorer.tsx`; reduced-motion & 2D/3D toggle verified in Chrome & WebKit. |

---

## 2. Automated Test Suite Summary (Run After Final Edit)

| Check | Command | Result |
|---|---|---|
| **TypeScript** | `pnpm --config.verifyDepsBeforeRun=false typecheck` | Pass (`0` errors) |
| **ESLint** | `pnpm --config.verifyDepsBeforeRun=false lint` | Pass (`0` errors, `0` warnings) |
| **Unit & API Integration** | `pnpm --config.verifyDepsBeforeRun=false test` | Pass (`4` files, `14` tests) |
| **Production Build** | `pnpm --config.verifyDepsBeforeRun=false build` | Pass (`36/36` routes built) |
| **Playwright E2E + Axe** | `pnpm --config.verifyDepsBeforeRun=false test:e2e` | Pass (`18/18` Google Chrome + `15/15` WebKit run; `3` Chrome-only specs skipped on WebKit) |

---

## 3. Pre-Existing Non-Blocking Environmental Notes

- `@react-three/fiber@9.8.2` emits a benign deprecation warning (`THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.`) against `three@0.188.0` when `<Canvas>` mounts; zero `THREE.Clock` calls exist in repository code.
- `tests/unit/components.test.tsx` logs a React `act(...)` warning inside Radix `AccordionCollectionInit` during the `FaqExplorer` filter test (pre-existing behavior; all assertions pass).
- Firefox Playwright project is not configured in `playwright.config.ts`; Chrome (`Blink`) and WebKit (`Safari`) were tested.

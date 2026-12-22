# Dr. Vishnu — Personal Medical Portfolio & Digital Dentistry Showcase

Personal portfolio and educational dental website for **Dr. Vishnu** at **Bellie Dental Clinic**, R.S. Puram, Coimbatore, Tamil Nadu, India.

> **Pre-Publication Notice:** Unverified academic credentials, conflicting institutional details, clinic registration numbers, unapproved clinical articles, and unverified contact numbers are intentionally gated in `src/config/doctor.ts` and `src/config/clinic.ts` until Dr. Vishnu provides documentary sign-off.

---

## Core Architecture & Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, TypeScript strict mode)
- **React:** `19.3.1`
- **Styling:** Tailwind CSS `4.3.5` + CSS custom tokens (`src/styles/tokens.css`)
- **Typography:** Self-hosted `Cormorant Garamond`, `Manrope`, and `Noto Sans Tamil` via `next/font/google`
- **Motion:** Motion for React (`motion/react` via `LazyMotion`) + GSAP `ScrollTrigger` (timeline indicator only; `prefers-reduced-motion` compliant)
- **Interactive 3D & Medical Visuals:** Lazy-loaded Three.js / React Three Fiber (`@react-three/fiber` + `@react-three/drei`) Tooth Anatomy Explorer and Dental Implant Explorer with automatic 2D annotated SVG fallbacks, plus Intraoral Scan and CBCT multiplanar educational visualizers
- **Validation & Accessibility:** React Hook Form + Zod (`src/lib/validation/appointment.ts`), Radix UI (`radix-ui`), WCAG 2.2 AA semantics, bilingual English / தமிழ் toggle
- **Testing:** Vitest, React Testing Library, Playwright (Chromium, Firefox, WebKit), `@axe-core/playwright`

---

## Directory Layout

- `src/app/` — Next.js App Router pages, API route (`/api/appointment`), `sitemap.ts`, `robots.ts`, and dynamic Open Graph image
- `src/config/` — Centralized governance registries (`doctor.ts`, `clinic.ts`, `site.ts`, `features.ts`)
- `src/content/` — Client-supplied biography draft, 5 clinical focus areas, 7 patient education guides, bilingual English/Tamil dictionaries, FAQ & glossary
- `src/components/` — Navigation, footer, 17 homepage sections, interactive 3D canvases, scientific SVG illustrations, and appointment form
- `src/lib/` — Governance filtering (`governance.ts`), Zod schemas (`validation/appointment.ts`), salted rate limiting (`security/rate-limit.ts`), Schema.org JSON-LD (`seo/structured-data.ts`)
- `docs/` — Architecture, design system, private content verification matrix, asset checklist, medical ethics review, security review, accessibility audit, performance report, deployment guide, and production readiness report
- `tests/` — Unit, API integration, and Playwright E2E + Axe tests

---

## Local Development & Verification

```bash
pnpm install
pnpm dev
```

Verification scripts:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

Configure `.env.local` using `.env.example` before enabling live appointment delivery (`webhook` or `resend`), verified clinic reception contacts, or map coordinates.

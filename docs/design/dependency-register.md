# Dependency Register — Project Ascension v3.0

Every package in `package.json` is verified active via static import audit (`unusedSrc: []`, `testOnlySrc: []`) with zero orphaned libraries, zero `--force`/`--legacy-peer-deps` workarounds, and zero conflicting lockfiles (`pnpm-lock.yaml` only).

---

## 1. Active Production Dependencies & Empirical Usage

| Package | Version | Purpose | Runtime Bundle Guardrail |
|---|---|---|---|
| `next` | `16.5.3` | App Router, static/SSG generation, Turbopack, `next/font/google`, `next/image` | Server-first pages; `prefetch={false}` on cross-route showcases protects homepage JS budget |
| `react` / `react-dom` | `19.3.1` | React runtime | Server Components by default; isolated `'use client'` boundaries |
| `gsap` / `@gsap/react` | `3.15.1` / `2.1.2` | `SplitText` headings, `ScrollTrigger` parallax & spine scrub, `CustomEase` | Dynamically imported via `import('@/lib/motion/gsap')` off critical initial load |
| `lenis` | `1.3.32` | Desktop fine-pointer inertial smooth scrolling (`SmoothScrollProvider.tsx`) | Dynamically loaded post-idle / first-wheel only on desktop `(pointer: fine)` + no reduced motion |
| `motion` | `15.0.3` | Header/ledger `layoutId` spring indicators, `EditorialReveal`, `MaskedFrameReveal` | Wrapped cleanly in `<LazyMotion features={domAnimation}>` + `<MotionConfig reducedMotion="user">` |
| `three` | `0.188.0` | Custom GLSL `OpticalShaderCanvas` + Fresnel 3D `ToothAnatomyCanvas` & `ImplantExplorerCanvas` | Pure modular Three.js (`@react-three/fiber` & `drei` removed); lazy behind `next/dynamic(..., { ssr: false })` + `IntersectionObserver` (`0 KB` on initial `/` paint) |
| `radix-ui` | `1.9.1` | Accessible `Dialog` (focus-trapped mobile drawer) and `Accordion` (FAQ & Home preview) | WCAG 2.2 AA keyboard semantics & Escape restoration built-in |
| `lucide-react` | `1.95.0` | Consistent vector UI icons | Named tree-shaken imports only |
| `react-hook-form` / `@hookform/resolvers` / `zod` | `7.94.0` / `7.0.25` / `4.6.7` | Client & `/api/appointment` request validation (`src/lib/validation/appointment.ts`) | Shared schema prevents validation drift |

---

## 2. Cleaned & Removed Unused Artifacts

- **`@react-three/fiber` (`9.8.2`) & `@react-three/drei` (`10.7.9`):** Removed in favor of direct modular `three` + `OrbitControls`, eliminating `THREE.Clock` deprecation warnings and shrinking lazy 3D payload cleanly.
- **`src/components/ui/AuthenticAssetPlaceholder.tsx`:** Removed completely (zero remaining imports once authentic `public/images/*.webp` assets replaced placeholder boxes).
- **Deprecated `src/components/sections/` modules:** Earlier redundant `DentalAnatomySection`, `FamilyLegacySection`, `GratitudeSection`, `PatientEducationSection`, `PatientJourneySection`, `PhilosophySection`, and `TechnologySection` deleted cleanly.

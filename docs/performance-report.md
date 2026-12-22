# Performance & Bundle Report

**Measured Environment:** Local production server (`next start -p 3100` on Next.js `16.5.3` Turbopack) tested in Google Chrome (`159.0.8154.110`) at `1440×900`.
**Data Source:** `reports/vitals-report.json` (measured at `2026-12-22T07:43:01.682Z`).

---

## 1. Measured Core Web Vitals & Initial Payload (`/`)

| Metric | Measured Value | Target Budget | Notes |
|---|---|---|---|
| Time to First Byte (TTFB) | `8 ms` | `< 800 ms` | Static prerendered App Router document (`35/35` static pages) |
| First Contentful Paint (FCP) | `296 ms` | `< 1800 ms` | Self-hosted `next/font/google` (`Cormorant Garamond`, `Manrope`, `Noto Sans Tamil`) |
| Largest Contentful Paint (LCP) | `296 ms` | `<= 2500 ms` | Text/editorial hero renders immediately without JS opacity block |
| Cumulative Layout Shift (CLS) | `0` | `<= 0.1` | Explicit dimensions & `font-display: swap` |
| Initial JS Transfer (excl. deferred 3D & GSAP) | `282.3 KB` (`17` chunks) | `~200 KB` target | Includes React 19, Next App Router runtime, Motion (`LazyMotion`), Radix UI Tabs/Dialog |
| Initial JS Decoded Size | `879.2 KB` | — | Three.js, React Three Fiber, Drei, and GSAP ScrollTrigger are deferred out of initial load |

---

## 2. Architecture Optimizations Applied

1. **Deferred 3D Medical Bundles (`next/dynamic` + `IntersectionObserver`)**:
   - `ToothAnatomyCanvas` and `ImplantExplorerCanvas` never load during initial above-the-fold page render; Three.js / R3F / Drei only load when the explorer enters `240px` of the viewport (and WebGL2 + reduced-motion checks pass).
2. **Deferred GSAP ScrollTrigger**:
   - `HeritageTimelineSection.tsx` dynamically imports `gsap` and `gsap/ScrollTrigger` only when desktop (`>= 1024px`) viewports approach the timeline and reduced-motion is off—reducing initial `/` JS transfer from `320.2 KB` down to `278.5 KB`.
3. **Lightweight Motion Runtime**:
   - Wrapped motion primitives in `<LazyMotion features={domAnimation}>` rather than bundling full `motion` drag/layout features globally.
4. **Privacy-First Map Loading**:
   - Zero third-party OpenStreetMap iframe bytes load until the visitor explicitly clicks `Load Interactive Map`.

---

## 3. Pending External Measurements

- **Lighthouse CI CLI Reports:** `lighthouse` CLI is not installed in the current environment; run `npx lighthouse http://localhost:3100 --output=html --output=json` against a deployed preview URL or local Chrome outside the sandbox to archive full 4-category Lighthouse scores prior to production launch.
- **200 KB Initial JS Target:** Initial transferred JS (`278.5 KB`) reflects React 19 + Next.js App Router + Radix + Motion client islands on `/`. Further trimming (e.g., pure CSS transitions instead of `LazyMotion` on `/` or server-rendering non-interactive shells) can bring initial JS below `200 KB` if desired.

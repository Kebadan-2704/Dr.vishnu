# Performance Report — Before & After Measurements

**Test Environment:** Local production server (`next start -p 3100`, Next.js `16.5.3` Turbopack), Google Chrome `1440×900` via Playwright `PerformanceObserver` (`reports/vitals-report.json`).  
**Baseline Measurement:** `2026-12-22T08:14:46.607Z` (`reports/baseline/vitals-report-baseline.json`)  
**Final Measurement:** `2026-12-22T09:19:46.482Z` (`reports/vitals-report.json`)

---

## 1. Before-vs-After Quantitative Comparison (`/`)

| Metric | Baseline (Before) | Transformed (After) | Target Budget | Delta |
|---|---|---|---|---|
| **TTFB** | `12 ms` | `23 ms` | `< 800 ms` | Within static loopback variance |
| **First Contentful Paint (FCP)** | `488 ms` | `360 ms` | `< 1800 ms` | **-128 ms (-26.2%)** |
| **Largest Contentful Paint (LCP)** | `488 ms` | `360 ms` | `<= 2500 ms` | **-128 ms (-26.2%)** |
| **Cumulative Layout Shift (CLS)** | `0` | `0` | `<= 0.1` | **`0` maintained** |
| **Homepage `<main>` Height (`1440px`)** | `14,698 px` | `11,792 px` | Reduced vertical bloat | **-2,906 px (-19.8%)** |
| **Initial JS Transfer (`/`)** | `282.3 KB` (`17` files) | `302.9 KB` (`17` files) | `<= 350 KB` | `+20.6 KB` (`+7.3%`, includes Motion/Radix/deferred scroll hooks) |
| **Initial JS Decoded (`/`)** | `879.3 KB` | `945.7 KB` | — | Three.js, R3F, Drei, Lenis & GSAP deferred off critical load |

---

## 2. Engineering Optimizations That Protected Performance

1. **Zero-GSAP Critical Hero Load:** Replaced Hero `DrawSVGPlugin` & `quickTo` with pure CSS SVG `pathLength="100"` stroke animation and a `~0.4 KB` RAF pointer tilt, cutting initial `/` JS from an early unoptimized `368.2 KB` spike down to `302.9 KB` and improving LCP from `488 ms` to `360 ms`.
2. **Preloaded `IBM_Plex_Mono` (`400, 500`) & Tightened `KineticHeading` Intersection Margin:** Eliminated an intermediate `0.0688` font-swap/SplitText shift, restoring `CLS = 0`.
3. **Strict Lazy 3D & Deferred Scroll Engine:** `ToothAnatomyCanvas`, `ImplantExplorerCanvas`, `GsapTimelineSpine`, and `Lenis` (`SmoothScrollProvider`) remain completely outside initial above-the-fold JavaScript execution.
4. **Known Measurement Limitation:** Local `lighthouse` CLI is not installed inside the workspace environment, and real-world p75 CWV (`INP`, mobile 4G `LCP`) must be verified against a deployed Vercel Preview/Production environment using Lighthouse CI and Chrome UX Report / RUM telemetry.

# Performance Report — Project Ascension v3.0

**Measurement Environment:** Local Next.js `16.5.3` (Turbopack) production server (`next start -p 3100`), Google Chrome (`1440×900`) Playwright `PerformanceObserver` (`reports/vitals-report.json`).

---

## 1. Quantitative Comparison (Baseline -> Post-v3.0 Transformation)

| Metric | Baseline (Pre-Redesign) | Post-v3.0 Studio Release | Target Budget | Result |
|---|---|---|---|---|
| **TTFB** | `12 ms` | `27 ms` | `< 800 ms` | Pass (local loopback) |
| **DOMContentLoaded** | `94 ms` | `98 ms` | — | Fast initial parse |
| **First Contentful Paint (FCP)** | `488 ms` | **`252 ms`** | `< 1800 ms` | **-236 ms (-48.4%)** |
| **Largest Contentful Paint (LCP)** | `488 ms` | **`252 ms`** | `<= 2500 ms` | **-236 ms (-48.4%)** |
| **Cumulative Layout Shift (CLS)** | `0` | **`0`** | `<= 0.1` | **`0` shift** |
| **Initial JS Transfer (`/`)** | `282.3 KB` | **`304.9 KB`** | `<= 350 KB` | **Under budget (`17` scripts, `923.4 KB` decoded)** |
| **Initial `three` / `GLSL` / `Lenis` / `SplitText` on LCP paint** | Deferred | **`0 KB`** | Non-blocking | Loaded via `next/dynamic(..., { ssr: false })` + idle / `IntersectionObserver` |

---

## 2. Architecture Decisions Enabling Visual Craft at High Speed

1. **Cross-Route Prefetch Containment (`prefetch={false}`):** Preventing automatic viewport prefetching across Header & Homepage section links (`SiteHeader`, `HeroSection`, `ExpertiseShowcaseSection`, `MeetDoctorSection`, `BellieClinicSection`, `HomeFaqPreviewSection`, `ContactConsultationSection`, `SiteFooterClient`) keeps initial `/` JS transfer well below `350 KB` (`304.9 KB`, down from an uncontained `362.5 KB` spike).
2. **Deferred Interactive Motion & WebGL:** `Lenis` loads on fine-pointer desktop after idle (`requestIdleCallback` / wheel intent); `SplitText`, `ScrollTrigger`, `OpticalShaderCanvas`, `ToothAnatomyCanvas`, and `ImplantExplorerCanvas` load strictly as their target sections approach the viewport via `IntersectionObserver`.
3. **Font Subset Self-Hosting & Zero LCP Block:** `Cormorant Garamond`, `Manrope`, `Noto Sans Tamil`, and `IBM Plex Mono` bundle via `next/font/google` cleanly, and Hero headings render immediately visible (`opacity: 1` SSR).
4. **Limitation:** Real-world p75 mobile field CWV (`LCP`, `INP`, `CLS` over 4G cellular networks) cannot be measured on unthrottled Windows loopback and should be verified via Vercel Speed Insights / Lighthouse CI post-deployment.

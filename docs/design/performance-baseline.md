# Performance Baseline — Pre-Transformation Measurements

**Measurement Date:** 2026-12-22 (`2026-12-22T08:14:46.607Z`)  
**Measured Command:** `pnpm --config.verifyDepsBeforeRun=false test:e2e` (running Next.js `16.5.3` production server `next start -p 3100`, Google Chrome `159` at `1440×900`, unthrottled local loopback)  
**Source File:** `reports/vitals-report.json`

---

## 1. Quantitative Baseline Metrics (`/`)

| Metric | Baseline Value | Target Budget | Notes |
|---|---|---|---|
| **TTFB** | `12 ms` | `< 800 ms` | Static prerendered document |
| **DOMContentLoaded** | `94 ms` | — | Fast initial HTML parse |
| **First Contentful Paint (FCP)** | `488 ms` | `< 1800 ms` | Self-hosted `next/font` subsets (`Cormorant Garamond`, `Manrope`, `Noto Sans Tamil`) |
| **Largest Contentful Paint (LCP)** | `488 ms` | `<= 2500 ms` | Hero headline paints immediately without blocking preloaders |
| **Cumulative Layout Shift (CLS)** | `0` | `<= 0.1` | Zero layout shifts on initial load |
| **Initial JS Request Count** | `17` scripts | — | Three.js / R3F / Drei & GSAP deferred out of critical path |
| **Initial JS Transfer Size** | `282.3 KB` | `<= 350 KB` (target `~220–280 KB`) | Includes React 19, Next runtime, Motion `LazyMotion`, Radix UI |
| **Initial JS Decoded Size** | `879.3 KB` | — | Decoded JS bundle weight before gzip/brotli |

---

## 2. Document Height & Complexity Baseline

| Viewport | `main#main-content` Height | Scroll Length |
|---|---|---|
| Desktop (`1440×900`) | `14,698 px` | `~16.3` viewports |
| Tablet (`768×1024`) | `17,660 px` | `~17.2` viewports |
| Mobile (`390×844`) | `22,855.5 px` | `~27.1` viewports |

---

## 3. Baseline Bottlenecks & Guardrails for Project Ascension

1. **Bundle Budget Discipline:** Any newly added animation modules (GSAP SplitText/DrawSVG/ScrollTrigger, optional Lenis smooth scroll, custom Hero canvas/shader) MUST stay tightly scoped so initial `/` JS transfer remains well under `350 KB` (and ideally close to or below the `282 KB` baseline) and heavy 3D/R3F modules remain deferred behind `next/dynamic(..., { ssr: false })` + `IntersectionObserver`.
2. **Font Budget Discipline:** Adding `IBM Plex Mono` for clinical index/coordinate telemetry must be limited to minimal weights (`400`, `500`) and subsets (`latin`) via `next/font/google` so font requests stay lean and CLS remains `0`.
3. **Vertical Pacing Optimization:** Compressing `/` from ~14,700 px (14 stacked boxes) into structured, denser, asymmetrical editorial chapters will dramatically improve scroll completion and reduce offscreen DOM paint work.
4. **Limitation Recorded:** Local `lighthouse` CLI is not installed in the sandboxed environment; Playwright Chrome `PerformanceObserver` metrics (`TTFB`, `FCP`, `LCP`, `CLS`, JS transfer/decoded bytes, DOM node count, console errors) provide reproducible local measurements, while field CWV (INP/LCP p75) requires post-deployment CrUX/RUM observation.

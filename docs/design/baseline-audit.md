# Baseline Audit — Dr. Vishnu / Bellie Dental Clinic (Pre-Transformation)

**Audit Date:** 2026-12-22  
**Audited Server:** Local Next.js `16.5.3` (Turbopack) dev server (`http://localhost:3001`) + production build (`next start -p 3100`)  
**Audited Viewports:** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844` / `375×812`), plus 12-width overflow matrix (`320px–2560px`).  
**Baseline Git Recovery Commit:** Initial baseline snapshot committed locally prior to Project Ascension changes.

---

## 1. Technical & Architectural Baseline

| Dimension | Current Implementation |
|---|---|
| **Framework & Version** | Next.js `16.5.3` (App Router, Turbopack, React `19.3.1`, TypeScript `5.9.3` strict mode) |
| **Package Manager** | `pnpm` `12.15.0` (`pnpm-lock.yaml` v9.0) |
| **Styling Stack** | Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + CSS variables in `src/styles/tokens.css` & `src/app/globals.css` |
| **Fonts** | Self-hosted via `next/font/google`: `Cormorant Garamond` (400/500/600/700 normal & italic), `Manrope` (400/500/600/700), `Noto Sans Tamil` (400/500/600) |
| **Animation Stack** | `motion` (`15.0.3`, `LazyMotion` + `domAnimation`), `gsap` (`3.15.1` dynamically imported only for 1 `ScrollTrigger` timeline bar) |
| **3D / WebGL Stack** | `three` (`0.188.0`), `@react-three/fiber` (`9.8.2`), `@react-three/drei` (`10.7.9`) behind `next/dynamic(..., { ssr: false })` + `IntersectionObserver` |
| **UI & Forms** | `radix-ui` (`1.9.1` Dialog, Tabs, Accordion), `lucide-react` (`1.95.0`), `react-hook-form` (`7.94.0`), `zod` (`4.6.7`) |
| **Governance Engine** | `src/config/doctor.ts`, `src/config/clinic.ts`, `src/config/features.ts`, `src/lib/governance.ts` (strict medical-ethics filter) |
| **Verification Suite** | `tsc --noEmit`, `eslint .`, `vitest run` (4 files / 13 tests), `playwright test` + `@axe-core/playwright` (Chrome + WebKit) |

---

## 2. Observed Functional & Runtime Health

- **HTTP & Route Integrity:** All 28 rendered public routes return HTTP `200`, expose a visible `<h1>`, produce **0 console errors**, **0 React hydration mismatches**, and **0 failed network requests**.
- **Single Console Warning:** `[warn] THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.` emitted inside `@react-three/fiber@9.8.2` against `three@0.188.0` whenever a `<Canvas>` mounts.
- **Automated Checks:**
  - `pnpm typecheck`: Pass (0 errors)
  - `pnpm lint`: Pass (0 errors, 0 warnings)
  - `pnpm test`: Pass (4 test files, 13 tests; one `act(...)` warning on `FaqExplorer` unit test)
  - `pnpm build`: Pass (35/35 static/SSG/API routes built)
  - `pnpm test:e2e`: Pass (27 executed tests across Google Chrome `159` and WebKit `27.2`, 0 Axe serious/critical violations)

---

## 3. Visual, UX & Art-Direction Problems Identified (Do-Not-Blindly-Replace List)

### 3.1 Hero & Above-the-Fold Placeholder Dominance
- **Problem:** Roughly 40% of the desktop Hero viewport (`1440×900`) is occupied by an empty beige `AuthenticAssetPlaceholder` frame (`PORTRAIT PENDING`) showing a dashed circle, camera icon, and boilerplate `"Official clinical portrait awaiting high-resolution photography..."`. On `/about` (mobile/tablet), this box consumes ~60% of the first viewport, pushing the entire biography off-screen.
- **Governance Constraint:** `AGENTS.md` forbids AI-generated portraits or stock interiors pretending to be Dr. Vishnu or Bellie Dental Clinic.
- **Design Diagnosis:** Keeping the governance rule does **not** require displaying an awkward wireframe camera placeholder in the Hero. The Hero right column should instead house a purposeful, brand-authentic interactive precision visual (e.g., an architectural optical reticle / procedural enamel-crystal WebGL & SVG sculpture embodying *"The Art of Precision"*), while photographic plate notices on `/about`, `/bellie-dental`, and `/gallery` are refined into compact, dignified museum-style archival folios.

### 3.2 Extreme Vertical Bloat & Repetitive Card Stacks
- **Problem:** On `/`, `<main>` measures **14,698 px** tall on desktop (`1440×900`), **17,660 px** on tablet (`768×1024`), and **22,855.5 px** on mobile (`390×844`) — stacking 14 sequential full-padding bands (`padding-block: clamp(4.5rem, 8vw, 8.5rem)`).
- **Card Fatigue:** Almost every section relies on identical white `#FFFFFF` rectangles with `1px` hairline borders and `rounded-[4px]` corners:
  - `/`: Expertise 2×2 boxes, 8 alternating Timeline boxes, 5 Clinic tab boxes, 3 Legacy boxes, 5 Journey tab boxes, 7 Insights boxes.
  - `/technology`: 5 identical boxes in a 3-column grid leave an orphan 3rd cell on row 2 (and orphan row 3 on tablet).
- **Subpage Uniformity:** Every subpage opens with an identical cream `PageIntro` header band (`Breadcrumb -> EYEBROW -> H1 -> Lead -> 1px rule`).

### 3.3 Under-Engineered Motion & Kinetic Choreography
- **Problem:** Despite shipping `gsap@3.15.1` and `motion@15.0.3`, the entire site currently uses only:
  1. Generic `opacity: 0.92 -> 1, y: 14 -> 0` slide-up (`EditorialReveal`) on text paragraphs.
  2. One `scaleY: 0 -> 1` timeline bar in `HeritageTimelineSection`.
- **Missing Studio Craft:** No coordinated Hero typographic reveal (`SplitText`), no centralized motion tokens (`src/lib/motion/`), no smooth inertial scroll option for desktop fine pointers, no bespoke SVG line-drawing animations on clinical schematics, no interactive micro-feedback (magnetic actions, sliding active indicators, shared-layout transitions), and no multi-section scroll choreography.

### 3.4 3D & Clinical Visualization Polish
- **3D Tooth (`ToothAnatomyCanvas.tsx`):** Procedural `LatheGeometry` appears visibly low-poly/faceted along the cusp rim and cross-section edge; root apices terminate bluntly; mobile toolbar wraps into 3 stacked rows above the canvas, crowding the model at `390×844`.
- **3D Implant (`ImplantExplorerCanvas.tsx`):** Crown geometry shows polygonal faceting; lacks bone/gingival context and lacks rotate/reset controls present on the Tooth Explorer.
- **CBCT & Intraoral Scan Diagrams:** Static 3-state SVG (`CbctEducationalDiagram`) and basic HTML `<input type="range">` slider (`DigitalScanVisualizer`) lack real-time multiplanar depth scrubbing and optical laser sweep choreography.

### 3.5 Responsive, Input & Bilingual Localization Gaps
- **Tablet (`768×1024`) `/appointment`:** Half-width email input clips placeholder text mid-word (`"Optional email for callback confi"`).
- **Mobile (`390×844`) `/faq`:** 5 category filter buttons stack across 4 vertical lines, pushing the FAQ list below the fold; search placeholder clips at `"Search questions (e.g., CBCT,"`.
- **Hero Hairlines (`390px` & `768px`):** The `top-[22%]` decorative horizontal rule slices right across the gap between supporting text and CTA buttons on mobile/tablet.
- **Partial Tamil Localization:** Clicking `தமிழ்` translates ~35–40% of `/` (hero, headings, identity strip, gratitude), leaving Expertise descriptions, Timeline milestones, 5 Philosophy principles, Facility tabs, Family Legacy cards, 3D Explorer labels, Technology specs, Insights cards, Contact card, and Footer completely in English. Patient Journey tabs mix English `"STAGE 01"` with Tamil titles.
- **Public Staging Meta-Copy:** References such as `"docs/asset-requirements.md"`, `"configurable via site configuration"`, and repetitive `"awaiting documentary sign-off"` notices read like internal developer checklists rather than calm clinical communication, while still needing strict ethical non-claim framing (`AGENTS.md`).

---

## 4. Archived Baseline Evidence

- Existing Playwright baseline captures in `reports/screenshots/`:
  - `reports/screenshots/home-desktop-1440.png`
  - `reports/screenshots/home-desktop-full.png`
  - `reports/screenshots/home-tablet-768.png`
  - `reports/screenshots/home-mobile-375.png`
  - `reports/screenshots/appointment-desktop-1440.png`
- Browser agent live dev inspection screenshots & recording (`2026-12-22`, desktop `1440×900`, tablet `768×1024`, mobile `390×844`) recorded in conversation artifacts (`recording.mp4` and step screenshots).

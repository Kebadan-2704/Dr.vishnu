# Motion & Choreography System — Project Ascension

## 1. Unified Timing & Easing Tokens (`src/lib/motion/tokens.ts`)

| Category | Duration | GSAP Ease | CSS Cubic-Bezier | Usage |
|---|---|---|---|---|
| **Immediate Feedback** | `100 ms` | `power2.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Active press, focus border snap |
| **Micro-Interactions** | `180 ms` | `power2.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Underline sweep, magnetic hover pull, icon shift |
| **UI State & Tabs** | `300 ms` | `power3.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Tab indicator slide (`layoutId`), Radix modal/accordion |
| **Editorial Entrances** | `620 ms` | `ascension` (`CustomEase`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Masked `SplitText` line reveals, folio plates |
| **Hero / Clinical Reveal** | `820 ms` | `ascension` (`CustomEase`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Non-blocking Hero reticle reveal, SVG `DrawSVG` lines |
| **Stagger Interval** | `45–70 ms` | — | — | Ledger items & split lines (max total stagger `<= 320 ms`) |

*No elastic or bouncy easing is used anywhere; every motion feels damped, weighted, and clinical.*

---

## 2. Strict Animation Engine Ownership (`AGENTS.md` Compliant)

To satisfy `AGENTS.md` ("Never attach both `motion/react` and `gsap` to the same DOM element") and eliminate redundant `requestAnimationFrame` loops:

1. **GSAP `3.15.1` + `@gsap/react` (`useGSAP`):**
   - Owns all `ScrollTrigger` scroll-choreographed timelines, `SplitText` masked line choreography, `DrawSVGPlugin` clinical schematic line drawing, `quickTo` fine-pointer magnetic buttons/precision cursor reticle, and desktop Lenis tick scheduling.
   - Uses `gsap.matchMedia()` so desktop, tablet/mobile, and `(prefers-reduced-motion: reduce)` run isolated responsive rules.
   - Every GSAP hook cleans up deterministically via `useGSAP` / `gsap.context().revert()`.
2. **Lenis `1.3.32` (`SmoothScrollProvider`):**
   - Activates **strictly** on fine-pointer non-reduced-motion viewports (`(pointer: fine)` + `(prefers-reduced-motion: no-preference)`).
   - `autoRaf: false` — driven solely by GSAP's ticker (`gsap.ticker.add`), synchronized to `ScrollTrigger.update`, and cleanly removed on unmount.
   - Disabled on touch screens (`pointer: coarse`), modals (`data-lenis-prevent`), and `prefers-reduced-motion: reduce`.
3. **Motion for React `15.0.3` (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`):**
   - Owns isolated React component state transitions (`layoutId` tab indicators in Technology/Journey/Clinic selectors, subtle state crossfades) on nodes NOT controlled by GSAP.
4. **Native CSS + View Transition API:**
   - Owns directional link underlines, button fills, focus rings, `@view-transition { navigation: auto; }`, and instant `@media (prefers-reduced-motion: reduce)` override.
5. **Three.js / R3F:**
   - Owns interactive 3D studio canvases (`ToothAnatomyCanvas`, `ImplantExplorerCanvas`, and optional lightweight `HeroPrecisionSculpture`), strictly behind `next/dynamic(..., { ssr: false })` + `IntersectionObserver`, paused when offscreen or tab hidden.

---

## 3. LCP & Reduced-Motion Safety Guarantees

- **Zero JS-Blocked Above-the-Fold Text:** Hero `<h1>` and supporting copy render immediately at `opacity: 1` in SSR HTML so First/Largest Contentful Paint never waits on JavaScript hydration or `SplitText`.
- **Reduced Motion Parity:** When `prefers-reduced-motion: reduce` is active, Lenis disables completely, `SplitText` skips splitting, `ScrollTrigger` parallax/pinning disables, 3D explorers default cleanly to their interactive 2D SVG schematics, and all information/CTAs remain 100% accessible.

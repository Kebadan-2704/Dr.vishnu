# Motion & Choreography System — Project Ascension v3.0

## 1. Unified Timing & Easing Tokens (`src/lib/motion/tokens.ts`)

| Interaction Class | Duration | GSAP Ease | CSS Cubic-Bezier | Target Surface |
|---|---|---|---|---|
| **Immediate Feedback** | `100 ms` | `power2.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Button presses, radio toggles, focus ring snap |
| **Micro-Interactions** | `180 ms` | `power2.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `.editorial-link` directional underlines, magnetic pull |
| **Stateful Tabs & Header** | `300 ms` | `power3.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `Motion layoutId` header rule & Expertise ledger cursor |
| **Editorial Line / Plate Reveal** | `680 ms` | `ascension` (`CustomEase`) | `cubic-bezier(0.16, 1, 0.3, 1)` | GSAP `SplitText` lines & `MaskedFrameReveal` clip wipes |
| **Clinical Diagram Draw** | `860–1050 ms` | `ascension` | `cubic-bezier(0.16, 1, 0.3, 1)` | Pure CSS `precisionStrokeDraw` calibration arcs |

---

## 2. Engine Ownership Matrix (Zero Dual-Engine Element Collisions)

1. **GSAP `3.15.1` + `@gsap/react` (`src/lib/motion/gsap.ts`):**
   - Owns asynchronous `SplitText` line-mask choreography (`KineticHeading.tsx`), desktop `ScrollTrigger` plate parallax (`ScrollParallaxPlate` in `ScrollChoreography.tsx` wrapped in `gsap.matchMedia()`), vertical Heritage Timeline spine scrub (`GsapTimelineSpine.tsx`), and the single RAF `gsap.ticker` loop driving Lenis.
   - Code-split via async dynamic `import('@/lib/motion/gsap')` so initial homepage script load stays under `305 KB` (`initialJsTransferKb: 304.9 KB`).
2. **Lenis `1.3.32` (`src/providers/SmoothScrollProvider.tsx`):**
   - Dynamically imported strictly on `(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)` after idle / first wheel intent.
   - Instantiated with `{ autoRaf: false, lerp: 0.088, smoothWheel: true, anchors: true, allowNestedScroll: true, respectReducedMotion: true }`, synchronized to `ScrollTrigger.update`, driven by `gsap.ticker`, paused automatically whenever `[role="dialog"][data-state="open"]` is mounted, and torn down cleanly on unmount.
3. **Motion for React `15.0.3` (`src/components/motion/MotionPrimitives.tsx`):**
   - Wrapped in `<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation}>`.
   - Owns UI layout springs (`header-active-rule`, `expertise-ledger-focus`), `EditorialReveal`, and `MaskedFrameReveal` clip-path curtain wipes on separate wrapper nodes cleanly isolated from GSAP transforms.
4. **Three.js `0.188.0` (`OpticalShaderCanvas.tsx`, `ToothAnatomyCanvas.tsx`, `ImplantExplorerCanvas.tsx`):**
   - Modular `WebGLRenderer` + `OrbitControls` + custom GLSL `ShaderMaterial` + `onBeforeCompile` Fresnel enamel rim lighting, using `performance.now()` timing (zero deprecated `THREE.Clock`), strictly gated behind `next/dynamic(..., { ssr: false })` and `IntersectionObserver`, automatically paused offscreen or when `document.hidden === true`.
5. **Native CSS & Browser APIs:**
   - `@view-transition { navigation: auto; }`, CSS underline wipes, `@media (prefers-reduced-motion: reduce)` hard override, and lightweight fine-pointer RAF `MagneticControl` & `PrecisionCursor` reticle.

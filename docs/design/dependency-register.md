# Dependency Register — Project Ascension

Every package in `package.json` is audited for React 19 / Next.js 16 compatibility, bundle cost, and functional necessity. Zero packages use `--force` or `--legacy-peer-deps`.

---

## 1. Retained Core Dependencies

| Package | Version | Purpose | Justification & Bundle Guardrail |
|---|---|---|---|
| `next` | `16.5.3` | Server-first App Router & static generation | Core framework, `next/font`, Turbopack, `opengraph-image` |
| `react` / `react-dom` | `19.3.1` | UI runtime | Framework baseline |
| `gsap` | `3.15.1` | Timeline scroll spine choreography | Already installed; dynamically imported outside critical Hero load strictly for desktop Heritage Timeline scrub (`GsapTimelineSpine`) |
| `motion` | `15.0.3` | Component UI state & shared `layoutId` transitions | Already installed; constrained via `<LazyMotion features={domAnimation}>` |
| `three` | `0.188.0` | Interactive 3D Tooth Anatomy & Implant Explorers | Strictly lazy-loaded behind `next/dynamic(..., { ssr: false })` + `IntersectionObserver` using direct modular `WebGLRenderer` + `OrbitControls` with `performance.now()` timing (`0` `THREE.Clock` warnings and `0 KB` initial `/` load impact) |
| `radix-ui` | `1.9.1` | Accessible Dialog, Tabs, Accordion primitives | Guarantees WCAG 2.2 AA focus traps, keyboard navigation, and ARIA roles |
| `lucide-react` | `1.95.0` | Consistent UI icons | Tree-shaken named imports only |
| `react-hook-form` / `@hookform/resolvers` / `zod` | `7.94.0` / `7.0.25` / `4.6.7` | Client + server appointment validation | Preserves identical validation contract across browser and `/api/appointment` |

---

## 2. Newly Installed Dependencies (Project Ascension)

| Package | Version | Purpose | Why Necessary & Bundle Guardrail |
|---|---|---|---|
| `lenis` | `1.3.32` | Desktop fine-pointer smooth inertial scroll | Delivers tactile editorial scroll synchronization with GSAP `ScrollTrigger` (`autoRaf: false` driven by `gsap.ticker`). Dynamically initialized only when `(pointer: fine)` and `(prefers-reduced-motion: no-preference)`; native scrolling retained on mobile/touch and reduced-motion (~5 KB gzipped). |
| `@gsap/react` | `2.1.2` | Official React lifecycle hook (`useGSAP`) | Eliminates manual `gsap.context()` boilerplate, handles React 19 StrictMode double-mount cleanup automatically (`react >= 17`, `gsap ^3.12.5`). |

---

## 3. Removed Dependencies (Post-Audit Optimization)

| Package | Removed Version | Reason Removed |
|---|---|---|
| `@react-three/fiber` | `9.8.2` | Triggered `THREE.Clock` deprecation console warnings under `three@0.188.0` and added unnecessary runtime reconciliation weight compared to direct modular `three` `WebGLRenderer`. |
| `@react-three/drei` | `10.7.9` | Unneeded helper wrappers once `OrbitControls` (`three/examples/jsm/controls/OrbitControls.js`) and 3D zoom/scroll controls were managed directly (~45 transitive packages removed, shrinking lazy 3D payload from `+961.4 KB` to `+628.3 KB` decoded). |

---

## 4. Intentionally Excluded Dependencies

- `@react-three/postprocessing` & `postprocessing`: Excluded to avoid multi-pass framebuffer overhead on mid-range mobile devices; mineral luster and contour highlights use `THREE.MeshPhysicalMaterial`.
- `@rive-app/react-canvas` / `lottie-web`: Excluded because all clinical diagrams (`HeroPrecisionInstrument`, `CbctEducationalDiagram`, `DigitalScanVisualizer`, `ToothCrossSectionSvg`, `ImplantDiagramSvg`, and `BellieClinicSection` bay icons) render directly as accessible inline React SVG.
- `clsx` / `tailwind-merge` / `class-variance-authority`: Not required for current component styling scope.

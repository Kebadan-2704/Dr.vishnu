# Responsive Design Strategy — Project Ascension v3.0

## 1. Breakpoint & Composition Engineering

Every viewport class from `320px` to `2560px` receives dedicated layout and motion budgeting rather than scaling desktop containers down blindly:

- **Small & Standard Mobile (`320×568`, `360×800`, `375×812`, `390×844`, `414×896`, `430×932`, `480px`, `600px`):**
  - 4-column structural grid (`20px` horizontal gutters).
  - **`320×568` Small Mobile Fold Protection:** `HeroSection` compacts display scale smoothly via `clamp(2.35rem, 6vw, 6.15rem)` so headline, supporting overview, and the primary `main a[href="/appointment"]` button sit cleanly above `y <= 568px` without overlapping the scroll-gated `MobileActionBar` (`scrollY > 240`).
  - **Mobile Drawer Fit (`375×812`):** Radix focus-trapped `#081423` full-height editorial menu fits grouped links (`01 Practice & Heritage`, `02 Clinical & Education`), single `/appointment` action, and clinic address cleanly within `812px`.
  - **`/about` Mobile Reading Order:** Biography prose renders *first* (`order-1 lg:order-2`) ahead of the sticky portrait and profile ledger so mobile visitors immediately reach Dr. Vishnu’s narrative.
  - Zero Lenis inertial interception, zero GLSL ambient canvas passes (`<768px`), and zero cursor-tracking listeners preserve touch scrolling and mobile battery life.
- **Tablet & Landscape Mobile (`768×1024`, `820px`, `1024×768`, `667×375` landscape):**
  - 8-column layout adaptation: Hero portrait constrains clean `aspect-[4/5]` ratio (`md:max-w-[460px]`) to eliminate horizontal head-cropping distortion, CBCT multiplanar viewer stacks cleanly up to `lg` (`1024px`), and form inputs avoid horizontal clipping.
- **Laptop, Desktop & Ultrawide (`1280px`, `1366px`, `1440px`, `1536px`, `1920px`, `2560px`):**
  - 12-column asymmetrical grid capped at `--container-max: 1440px` with reading measures locked to `62ch`.
  - Fine-pointer `(pointer: fine)` activates `Lenis` + `gsap.ticker`, `ScrollParallaxPlate` differential depth, `PrecisionCursor` context badges, and `OpticalShaderCanvas` (`DPR <= 1.5`, paused offscreen).

---

## 2. Verified Overflow & Touch Telemetry

- **Playwright 17-Width + Landscape Spec:** `0` horizontal overflow failures across `320`, `360`, `375`, `390`, `414`, `430`, `480`, `600`, `768`, `820`, `1024`, `1280`, `1366`, `1440`, `1536`, `1920`, `2560px`, and `667×375` landscape.
- **Forensic Probe (`390×844` Mobile & `1440×900` Desktop Touch Bounds):** Down to `1` sub-`44px` node total (solely the visually hidden `1×1` `Skip to main content` skip link which expands to full size on keyboard focus); every visible link, pill filter, accordion trigger, zoom button, and CTA satisfies `>= 44×44px`.

# Responsive Design Strategy — Project Ascension

## 1. Breakpoint & Grid Architecture

- **Small / Standard / Large Mobile (`320px`, `360px`, `375px`, `390px`, `414px`, `430px`, `480px`, `600px`):**
  - 4-column grid, `20px` outer horizontal gutters (`clamp(1.25rem, 4vw, 4rem)`), single-column editorial reading stacks.
  - **Dedicated Mobile Art Direction:**
    - `/about`: Long-form biography renders *above* the profile summary and archival plate (`order-1 lg:order-2`) so patients read prose immediately.
    - `/faq`: Category filter buttons sit in a single horizontal scrollable rail (`overflow-x-auto flex-nowrap sm:flex-wrap`) so filters never stack across 4 vertical lines.
    - `ToothAnatomyExplorer` & `ImplantExplorer`: Compact 2-row control toolbar keeps the 3D/2D anatomy visible above the lower fold.
    - Disabled desktop-only enhancements: Lenis inertial scroll, magnetic hover offsets, fine-pointer precision reticle, and timeline `ScrollTrigger` scrubbing.
- **Tablet (`768px`, `820px`, `1024px`):**
  - 8-column adaptive layout (`md:grid-cols-2` / `md:grid-cols-12` spreads).
  - Concise form input placeholders (`Optional email for updates`) prevent mid-word clipping at `768px`.
  - Grouped mobile/tablet navigation drawer (`01 Practice & Heritage`, `02 Clinical & Education`, numbered `01`–`11`, `data-lenis-prevent`).
- **Laptop / Desktop / Ultrawide (`1280px`, `1366px`, `1440px`, `1536px`, `1920px`, `2560px`):**
  - 12-column mathematical grid bounded by `max-width: 1480px` (`--container-max`) so line lengths never stretch beyond `64ch` (`--prose-measure`) even on 2560px ultrawide displays.
  - Desktop `1024px+` activates single-row primary nav with animated `layoutId` indicator, sticky side columns (`lg:sticky lg:top-28`), and fine-pointer Lenis scroll + precision cursor reticle.

## 2. Orientation & Safe Viewport Verification

- Tested in portrait (`390×844`, `768×1024`) and mobile landscape (`667×375`) plus full 17-width matrix (`320px` to `2560px`) in automated Playwright specs (`tests/e2e/portfolio.spec.ts`) asserting `document.documentElement.scrollWidth <= window.innerWidth`.
- Every interactive control enforces `min-h-[44px]` (`44px–50px`) touch targets and WCAG 2.2 AA visible focus rings.

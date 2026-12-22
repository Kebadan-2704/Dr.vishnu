# Accessibility Audit Report — WCAG 2.2 AA

**Audit Engine:** `@axe-core/playwright` (`4.14.1`) running WCAG 2.0 A/AA, WCAG 2.1 AA, and WCAG 2.2 AA rule tags (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`).
**Browsers Tested:** Google Chrome (`159.0.8154.110`) and WebKit (`27.2`).

---

## 1. Automated Axe Audit Results

| Route | Chrome Violations (Serious / Critical) | WebKit Violations (Serious / Critical) | Status |
|---|---|---|---|
| `/` (Homepage) | 0 | 0 | Pass |
| `/about` | 0 | 0 | Pass |
| `/expertise/root-canal-treatment` | 0 | 0 | Pass |
| `/technology` | 0 | 0 | Pass |
| `/appointment` | 0 | 0 | Pass |
| `/faq` | 0 | 0 | Pass |

---

## 2. Issues Identified & Resolved During Audit

1. **`aria-required-children` on Clinic Showcase (`src/components/sections/BellieClinicSection.tsx`)**:
   - *Finding:* Two navigation `<Link>` elements resided inside the `role="tablist"` container.
   - *Fix:* Separated navigation action links outside the `role="tablist"` wrapper.
2. **Color Contrast on Teal Backgrounds (`TechnologySection.tsx`, `PatientJourneySection.tsx`, `GratitudeSection.tsx`)**:
   - *Finding:* Small `#B49A70` bronze labels over `#123D3A` Surgical Teal measured `4.44:1` (below the `4.5:1` AA threshold for small text).
   - *Fix:* Upgraded bronze-tinted labels on `#123D3A` surfaces to `#DECAA6` (`> 6.5:1` AA/AAA).
3. **`definition-list` Structure (`src/app/about/page.tsx`, `src/components/sections/FaqExplorer.tsx`)**:
   - *Finding:* A disclaimer `<div>` and a subtitle `<p>` were placed inside `<dl>` outside `<dt>`/`<dd>` tags.
   - *Fix:* Moved the disclaimer paragraph outside `</dl>` and placed Tamil glossary subtitle spans cleanly inside `<dt>`.

---

## 3. Inclusive UX & Elderly Readability Measures

- **Skip Navigation Link:** `<a href="#main-content">` is the first focusable DOM control across all routes.
- **Accessible Mobile Drawer:** Uses Radix UI `Dialog` for automatic focus trapping, `Escape` key dismissal, and focus restoration.
- **Touch Targets & Form Labels:** Interactive tabs, buttons, and inputs enforce minimum `44px–50px` height with explicit `<label>` associations and `role="alert"` error messaging.
- **Non-WebGL & Reduced-Motion Fallbacks:** Both 3D explorers (`ToothAnatomyExplorer`, `ImplantExplorer`) automatically fall back to interactive 2D anatomical SVG diagrams and tabular descriptions when `prefers-reduced-motion: reduce` or missing WebGL2 is detected.
- **Bilingual Switcher:** English / தமிழ் (`Noto Sans Tamil`) switcher updates navigation, hero, journey, FAQ, and appointment guidance immediately.

# Accessibility Report — Project Ascension v3.0 (WCAG 2.2 AA)

**Verification Tools:** `@axe-core/playwright` (`4.14.1` with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) across Google Chrome and WebKit Safari, plus Playwright heading-hierarchy & reduced-motion tests and 29-route forensic probe verification.

---

## 1. Automated Axe-Core Audit Matrix

| Route | Chrome Serious/Critical | WebKit Serious/Critical | Label Mismatches (WCAG 2.5.3) | Status |
|---|---|---|---|---|
| `/` | `0` | `0` | `0` | Pass |
| `/about` | `0` | `0` | `0` | Pass |
| `/expertise/root-canal-treatment` | `0` | `0` | `0` | Pass |
| `/technology` | `0` | `0` | `0` | Pass |
| `/appointment` | `0` | `0` | `0` | Pass |
| `/faq` | `0` | `0` | `0` | Pass |
| `/specimen` (internal QA) | `0` | `0` | `0` | Pass |

---

## 2. Structural, Reduced-Motion & Assistive Safeguards

1. **Heading Hierarchy Integrity (`29` routes verified):** Forensic probe reported `Heading skips/h1 issues: []` (`0` single-route skipped headings; resolved `/faq` `<h2 class="sr-only">` structure cleanly).
2. **Reduced Motion Parity (`prefers-reduced-motion: reduce`):**
   - Verified in both Chrome and WebKit Playwright specs: `ToothAnatomyExplorer` renders interactive 2D SVG anatomy directly when `prefers-reduced-motion: reduce` is set.
   - CSS resets animations/transitions to `0.01ms` (`globals.css`), `MotionConfig reducedMotion="user"` snaps React Motion transitions, `SmoothScrollProvider` skips Lenis completely, `KineticHeading` skips `SplitText`, `OpticalShaderCanvas` halts GPU draws, and `ScrollParallaxPlate` / `PrecisionCursor` detach cleanly.
3. **Tamil Screen-Reader & Glyphs Safety:** `KineticHeading` preserves semantic `<h1>`/`<h2>`/`<h3>` elements at `opacity: 1` pre-JS and skips GSAP `SplitText` DOM wrapping whenever `locale === 'ta'` or Tamil characters match `[\u0B80-\u0BFF]`.
4. **Limitation:** Automated Axe sweeps and Playwright keyboard/focus tests do not constitute certification; full manual screen-reader verification (NVDA / VoiceOver) should precede clinical marketing announcements.

# Accessibility Report — Project Ascension (WCAG 2.2 AA)

**Verification Engines:** `@axe-core/playwright` (`4.14.1` with tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) across Google Chrome and WebKit Safari, plus manual live keyboard/focus/reduced-motion verification in Chrome DevTools (`http://localhost:3002`).

---

## 1. Automated Axe-Core Audit Matrix

| Route | Chrome Serious/Critical | WebKit Serious/Critical | Status |
|---|---|---|---|
| `/` | `0` | `0` | Pass |
| `/about` | `0` | `0` | Pass |
| `/expertise/root-canal-treatment` | `0` | `0` | Pass |
| `/technology` | `0` | `0` | Pass |
| `/appointment` | `0` | `0` | Pass |
| `/faq` | `0` | `0` | Pass |
| `/specimen` (internal QA) | `0` | `0` | Pass |

---

## 2. Manual Keyboard, Focus, Motion & Screen-Reader Checks

1. **Skip Navigation & Landmarks:** `<a href="#main-content">Skip to main content</a>` is the first focusable control across every page; `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>` landmarks are cleanly structured with single `<h1>` headings.
2. **Mobile Drawer Focus Management (`SiteHeader.tsx`):** Opening the Radix `Dialog` menu traps focus inside the drawer, `Escape` closes it cleanly, and focus returns directly to `"Open navigation menu"`.
3. **Reduced-Motion Support (`prefers-reduced-motion: reduce`):**
   - Verified via Playwright (`emulateMedia({ reducedMotion: 'reduce' })`) on `/expertise/root-canal-treatment`: 3D WebGL canvas automatically yields to the accessible 2D annotated `ToothCrossSectionSvg`.
   - Verified across `globals.css`, `MotionConfig reducedMotion="user"`, `SmoothScrollProvider.tsx` (Lenis disabled), `KineticHeading.tsx` (`SplitText` disabled), `HeroPrecisionInstrument.tsx` (RAF micro-tilt disabled), and `PrecisionCursor` (disabled).
4. **Tamil Ligature & Bilingual Integrity:** `SplitText` intentionally bypasses `locale === 'ta'` so compound Tamil glyphs (`க + ொ`, `வேர்`) never split mid-ligature.
5. **Contrast & Elderly Ergonomics:** Body font `17px–19px`, line-height `1.65`, measure capped at `64ch`, touch targets `>= 44px`, `#123D3A` (`10.6:1`) & `#202523` (`13.8:1`) on `#F5F3ED`, `#DECAA6` (`> 6.5:1`) on `#123D3A`/`#102523`, and `#6B5836` (`5.9:1`) on `#F5F3ED`.
6. **Known Limitation:** Automated Axe checks plus Chrome DevTools keyboard/ARIA verification do not replace full testing with dedicated screen-reader software (NVDA/JAWS/VoiceOver) prior to public production launch.

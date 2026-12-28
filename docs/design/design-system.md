# Design System — Project Ascension v3.0 ("Architectural Clinical Atelier")

**Design System Version:** `3.0` (`Architectural Clinical Atelier`)  
**Token Source:** `src/styles/tokens.css` & `src/app/globals.css`

---

## 1. Semantic Color Architecture

A four-register tonal system balancing calm Alabaster readability for patients with dark Abyssal optical focus chambers for interactive 3D/shader inspection and heritage continuity:

| Semantic Token | Hex / Value | Role | Contrast / Accessibility |
|---|---|---|---|
| `--surface-ground` | `#F8F8F6` | Mineral Alabaster primary canvas | Warm unbleached architectural ground preventing sterile white glare |
| `--surface-subtle` | `#EFECE5` | Warm Travertine Silk alternating bands | Clear spatial separation without drop-shadowed cards |
| `--surface-elevated` | `#FFFFFF` | Pure Porcelain interactive form / schematic panels | High-legibility focal contrast for form fields and tabs |
| `--surface-studio` | `#081423` | Abyssal Sapphire optical chamber (GLSL Shader, 3D Explorers, Mobile Drawer, Footer) | Deep contrast anchoring WebGL geometry & monochrome typography |
| `--surface-studio-elevated` | `#0F233A` | Elevated dark guidance panel inside 3D chambers | Layered panel differentiation over `#081423` |
| `--ink-brand` | `#0D1E33` | Sovereign Sapphire headings, primary buttons, active states | `> 15.0:1` on `#F8F8F6` (AAA) |
| `--ink-primary` | `#16202C` | Graphite Charcoal body prose | `> 14.0:1` on `#F8F8F6` (AAA) |
| `--ink-secondary` | `#4B5866` | Slate secondary body prose & metadata | `~6.7:1` on `#F8F8F6` (AA/AAA) |
| `--ink-accent` | `#7A5B28` | Accessible Brass-Bronze labels on Alabaster / Travertine | `~5.9:1` on `#F8F8F6` (WCAG AA compliant) |
| `--color-bronze` | `#B89352` | Brushed Champagne Brass focus outlines, active hairlines, GLSL contours | Reserved for strokes, focus indicators, and dark-ground highlights |
| `--ink-on-dark` | `#F8F8F6` | Luminous Alabaster text on dark sapphire | `> 15.0:1` on `#081423` (AAA) |
| `--ink-on-dark-muted` | `#CBD5E1` | Cool Steel secondary copy on dark surfaces | `> 10.5:1` on `#081423` (AAA) |
| `--ink-on-dark-accent` | `#E8CC96` | Champagne highlight text on `#081423` / `#0D1E33` | `> 8.0:1` on `#081423` (AAA) |

---

## 2. Systematic Spacing Scale (`4px` to `192px`)

Defined as CSS custom properties `--space-1` (`0.25rem` / `4px`) through `--space-48` (`12rem` / `192px`):
`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192px`.

Fluid editorial band cadence:
- `--section-y`: `clamp(3.75rem, 6.8vw, 6.75rem)` (`60px` mobile to `108px` desktop)
- `--section-y-compact`: `clamp(3rem, 5.2vw, 5.25rem)`
- `--gutter-x`: `clamp(1.25rem, 4.2vw, 4rem)` (`20px` mobile to `64px` desktop)
- `--container-max`: `1440px`

---

## 3. Responsive 12 / 8 / 4 Architectural Grid

- **Desktop (`>= 1024px`):** 12-column asymmetrical grid (`lg:grid-cols-12`, 7/5, 5/7, 6/6, 4/8 spreads) + `.monograph-grid` helper in `globals.css`.
- **Tablet (`768px–1023px`):** 8-column adaptive layout stacking portraits cleanly at constrained proportions (`md:max-w-[460px]`) without distorted crops.
- **Mobile (`< 768px`):** 4-column grid (`20px` safe horizontal gutters) with above-the-fold CTA preservation down to `320×568`.

---

## 4. Deliberate Surface & Geometry Hierarchy

- **`0px–2px` Architectural Plates (`.atelier-plate`):** Full-height editorial portrait spreads, gallery plates, 3D labs, and hairline ledger indices replace blanket rounded box wrappers (`rounded-2xl shadow`), removing generic card repetition.
- **`3px` Interactive Action Controls (`--radius-sharp`):** Sharp technical precision radii on primary CTA buttons, search inputs, category toggles, and mobile dock buttons.
- **`9999px` Optical Focal Markers Only:** Status indicators and calibration dots exclusively.

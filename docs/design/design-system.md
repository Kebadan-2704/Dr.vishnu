# Design System — Project Ascension ("Swiss Clinical Monograph")

**Design System Version:** `2.0` (`Concept A — Precision`)  
**Token Source:** `src/styles/tokens.css` & `src/app/globals.css`

---

## 1. Semantic Color Architecture

All mandatory Bellie Dental Clinic colors are preserved and expanded into an accessible, stepped-contrast tonal system:

| Semantic Token | Hex / Value | Role | Contrast / Accessibility |
|---|---|---|---|
| `--surface-ground` | `#F5F3ED` | Porcelain Ivory primary canvas | Warm matte ground reducing clinical white glare |
| `--surface-subtle` | `#ECE8DD` | Warm Travertine alternate band / table row tint | Subtle depth shift without drop shadows |
| `--surface-elevated` | `#FAF8F3` | Elevated monograph folio & ledger surface | Replaces sterile `#FFFFFF` card stacking |
| `--surface-pure` | `#FFFFFF` | Crisp input controls & optical focus panels | High boundary clarity for form interaction |
| `--surface-sage` | `#E1EAE6` | Clinical Sage active tint & calm callouts | Soft mineral highlight |
| `--surface-studio` | `#102523` | Midnight Forest studio chambers (3D, Gratitude, Footer) | Immersive optical focus zone |
| `--surface-studio-elevated` | `#15312E` | Dark studio control panel surface | Elevated layer inside dark 3D chambers |
| `--ink-primary` | `#202523` | Graphite primary body prose | `13.8:1` on `#F5F3ED` (AAA) |
| `--ink-brand` | `#123D3A` | Surgical Teal headings, primary buttons, brand ink | `10.6:1` on `#F5F3ED` (AAA) |
| `--ink-secondary` | `#4E5955` | Mineral Slate captions & muted metadata | `6.8:1` on `#F5F3ED` (AA/AAA) |
| `--ink-accent-aa` | `#6B5836` | Burnished Bronze text on Ivory/Stone | `5.9:1` on `#F5F3ED` (AA) |
| `--ink-on-dark` | `#F5F3ED` | Porcelain text on Midnight Forest | `14.3:1` on `#102523` (AAA) |
| `--ink-on-dark-muted` | `#C9D8D3` | Sage ink on dark surfaces | `10.2:1` on `#102523` (AAA) |
| `--ink-on-dark-bronze` | `#DECAA6` | Luminous Champagne label on dark Teal/Forest | `> 6.5:1` on `#123D3A` (AA) |
| `--color-bronze` | `#B49A70` | Hairline rules, focus rings, graphic accents, dark-surface SVG lines | Never used for small body text on light ground |
| `--status-success` | `#123D3A` | Positive feedback & validation confirmation | Paired with `#E1EAE6` surface |
| `--status-warning` | `#6B5836` | Honest pending integration / pre-review status | Paired with `#F5F3ED` surface |
| `--status-error` | `#8F2D24` | Accessible inline validation alerts | `> 7.0:1` on `#FDF2F0` |

---

## 2. Systematic Spacing Scale (`4px` to `192px`)

Defined as CSS variables `--space-1` (`4px`) through `--space-48` (`192px`):
`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192px`.

Fluid editorial section spacing:
- `--section-y`: `clamp(3.25rem, 5.5vw, 5.75rem)` (`52px` mobile -> `92px` desktop) — tightens homepage flow from `14,698px` to crisp monograph pacing.
- `--section-y-hero`: `clamp(2.5rem, 4.5vw, 4.5rem)`
- `--gutter-x`: `clamp(1.25rem, 4vw, 4rem)` (`20px` mobile -> `64px` desktop)
- `--container-max`: `1480px`

---

## 3. Responsive 12 / 8 / 4 Grid System

- **Desktop (`>= 1024px`):** 12-column grid (`grid-cols-12`), asymmetric spreads (`7/5`, `5/7`, `4/8`), CSS Subgrid / aligned baseline rules.
- **Tablet (`768px–1023px`):** 8-column adaptive layout (`md:grid-cols-8` / stacked split panels), eliminating orphan cards.
- **Mobile (`< 768px`):** 4-column structural grid (`20px` outer safe margins), dedicated vertical rhythm, horizontal scrollable pill bars where appropriate so filters never occupy 4 stacked lines.

---

## 4. Surface & Elevation Rules (Anti-SaaS Card Discipline)

- **No Arbitrary Rounded Boxes:** Do not wrap every section item in `#FFFFFF rounded-[4px]` boxes with drop shadows.
- **Hierarchy by Surface Contrast & Hairlines:**
  - `0px` radius on architectural ledger rows, full-bleed bands, and broadsheet horizontal dividers (`1px solid var(--border-hairline)`).
  - `2px` radius (`--radius-sharp`) on technical tags, folio chips, and coordinate markers.
  - `4px` radius (`--radius-panel`) reserved strictly for interactive controls (buttons, form inputs, tabbed visualizers, Radix dialogs).
  - `9999px` strictly on anatomical 3D hotspot pills and live reticle dots.
- **Elevation:** Flat tonal layering (`--surface-ground` -> `--surface-subtle` -> `--surface-elevated` -> `--surface-studio`) with `1px` crisp architectural borders instead of blurred drop shadows.

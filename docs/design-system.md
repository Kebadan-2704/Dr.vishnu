# Visual Design System — Dr. Vishnu ("The Art of Precision")

## 1. Creative Direction & Rationale

The aesthetic deliberately breaks away from generic blue-and-white clinical templates, SaaS card grids, glowing gradients, and artificial stock smiles. It draws from Swiss editorial typography, architectural print monographs, and calm hospitality spaces so elderly patients feel unhurried and fellow clinicians recognize restraint and discipline.

---

## 2. Color System & Contrast Discipline

| Token | Name | Hex | Role | Contrast Notes |
|---|---|---|---|---|
| `--color-ivory` | Porcelain Ivory | `#F5F3ED` | Primary editorial page background | Warm paper ground; reduces harsh clinical glare |
| `--color-teal` | Surgical Teal | `#123D3A` | Primary brand ink, primary CTA fill, key structural accents | `10.6:1` against Ivory (WCAG AAA) |
| `--color-forest` | Midnight Forest | `#102523` | Immersive dark studio bands (3D explorers, Footer) | `14.3:1` with Ivory text (WCAG AAA) |
| `--color-bronze` | Champagne Bronze | `#B49A70` | Hairline rules, heritage timeline strokes, icons on dark surfaces | `6.2:1` on Midnight Forest (`#102523`). **Never used for body text on light Ivory**; dark-bronze `#6B5836` (`5.9:1`) is used whenever bronze-tinted text appears on Ivory. |
| `--color-sage` | Clinical Sage | `#C9D8D3` | Subtle callout surfaces & secondary borders | Calm mineral tint; pairs with Graphite/Teal ink |
| `--color-graphite` | Graphite | `#202523` | Primary body text | `13.8:1` on Ivory (WCAG AAA) |
| `--color-white` | Pure White | `#FFFFFF` | High-clarity elevated forms, paper plates, crisp inputs | Clear boundary for older readers completing forms |

---

## 3. Typography & Elderly Readability

- **Display Serif**: `Cormorant Garamond` (weights 400, 500, 600, italic) — authoritative architectural voice for headlines and pull quotes.
- **Body & UI Sans**: `Manrope` (weights 400, 500, 600, 700) — generous open counters, clear numeral distinction, high legibility for older visitors.
- **Tamil Support**: `Noto Sans Tamil` (weights 400, 500, 600) — loaded cleanly via `next/font/google` for authentic English / தமிழ் switching.
- **Fluid Type Scale (`clamp()`)**:
  - Hero display: `clamp(2.65rem, 5.2vw, 4.75rem)` (`line-height: 1.05`, tight architectural tracking `-0.02em`)
  - Section H2: `clamp(2rem, 3.4vw, 3.15rem)`
  - Body text: `clamp(1.0625rem, 0.95rem + 0.32vw, 1.1875rem)` (`17px` to `19px`, `line-height: 1.65`, measure capped around `66ch`)
- **Touch Targets**: All interactive buttons, links in navigation/forms, and accordion triggers meet or exceed `44px × 44px`.

---

## 4. Layout Grid & Structural Rhythm

- **Grid**: 12-column desktop editorial grid (`max-width: 1480px`, fluid outer padding `clamp(1.25rem, 4vw, 4rem)`).
- **Art Direction**: Asymmetrical hero (`7 cols` typography / `5 cols` portrait plate), horizontal 5-part identity ledger, featured Endodontics centerpiece paired with a 2×2 staggered ledger (avoiding uniform 3-column SaaS cards), fine `1px` architectural hairlines, crisp `4px` (`0.25rem`) maximum card radii on structural panels.
- **Motion Discipline**:
  - Micro-interactions: `150–250ms` ease-out.
  - UI toggles/accordions: `250–380ms`.
  - Section/image mask reveals: `550–800ms` (using Motion for React or GSAP ScrollTrigger independently—never combined on the same DOM node).
  - Full `prefers-reduced-motion: reduce` fallback keeping all primary prose readable immediately.

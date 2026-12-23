# Typography System — Project Ascension

## 1. Typeface Selection & Licensing

Strict maximum of **two principal type families**, plus **one constrained technical monospace treatment** (and Tamil script parity), all self-hosted at build time via `next/font/google` with zero runtime Google font requests:

| Role | Typeface | Weights & Styles | License | Loading Policy |
|---|---|---|---|---|
| **Primary Display & Editorial Serif** | `Cormorant Garamond` | `400, 500, 600, 700` (normal + italic) | SIL Open Font License 1.1 | Critical preload (`display: 'swap'`, latin subset) |
| **Primary Body & Interface Sans** | `Manrope` | `400, 500, 600, 700` | SIL Open Font License 1.1 | Critical preload (`display: 'swap'`, latin subset) |
| **Tamil Bilingual Script** | `Noto Sans Tamil` | `400, 500, 600, 700` | SIL Open Font License 1.1 | Automatic unicode-range subsetting (`display: 'swap'`) |
| **Limited Technical Metadata Mono** | `IBM Plex Mono` | `400, 500` | SIL Open Font License 1.1 | Non-blocking (`preload: false`, `display: 'swap'`) for indices, coordinates, CBCT/scan telemetry |

---

## 2. Fluid Type Scale (`clamp()`) & Optical Rules

| Token | Role | Fluid Size Range | Line Height | Tracking / Measure |
|---|---|---|---|---|
| `--text-hero` | Hero Display | `clamp(2.85rem, 6.1vw, 5.75rem)` (`45.6px`–`92px`) | `1.01` | `-0.026em`, `text-wrap: balance`, `font-kerning: normal` |
| `--text-h1` | Inner Page H1 | `clamp(2.35rem, 4.4vw, 4.25rem)` (`37.6px`–`68px`) | `1.04` | `-0.022em`, `text-wrap: balance` |
| `--text-h2` | Section Heading | `clamp(1.95rem, 3.2vw, 3.25rem)` (`31.2px`–`52px`) | `1.09` | `-0.018em`, `text-wrap: balance` |
| `--text-h3` | Sub-heading / Discipline Title | `clamp(1.375rem, 1.9vw, 1.95rem)` (`22px`–`31.2px`) | `1.20` | `-0.012em` |
| `--text-body` | Elderly-Friendly Body Copy | `clamp(1.0625rem, 0.96rem + 0.28vw, 1.1875rem)` (`17px`–`19px`) | `1.65` | `max-width: 64ch`, `text-wrap: pretty` |
| `--text-small` | Secondary / Table Copy | `0.9375rem` (`15px`) | `1.55` | `0em` |
| `--text-label` | Eyebrows & Navigation | `0.8125rem` (`13px`) | `1.35` | `0.12em` uppercase for index eyebrows |
| `--text-mono` | Coordinates, Indices & Telemetry | `0.75rem` (`12px`) | `1.4` | `0.08em`, `font-variant-numeric: tabular-nums` |

---

## 3. CSS Typographic Craft & Accessibility Safeguards

- `font-kerning: normal;` & `font-optical-sizing: auto;` applied on serif display headings.
- `font-variant-numeric: tabular-nums;` applied on timeline labels, step counters (`01`–`05`), and CBCT/optical telemetry readouts so changing numbers never jitter horizontally.
- `text-wrap: balance;` on `h1`–`h3` to prevent awkward single-word widows on narrow viewports.
- `text-wrap: pretty;` on editorial prose paragraphs (`<p>`).
- **Tamil Script Integrity:** `SplitText` word/line splitting NEVER runs over Tamil text (`locale === 'ta'`), preventing ligature breaking (`கொ`, `கு`, `வேர்`), instead falling back cleanly to masked block reveals.
- **Internal Typography Specimen:** Verified at `/specimen` (`robots: noindex, nofollow`, excluded from `sitemap.xml` and patient nav) across `320px`, `375px`, `768px`, `1024px`, `1440px`, and `2560px`.

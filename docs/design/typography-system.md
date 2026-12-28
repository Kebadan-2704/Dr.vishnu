# Typography System — Project Ascension v3.0

## 1. Typeface Pairing & Self-Hosted Licensing

Maximum of **two principal Latin type families** paired with **Tamil bilingual parity** and **constrained technical coordinates**, self-hosted via `next/font/google` (`src/app/layout.tsx`) with zero runtime font network overhead:

| Role | Font Family | Weights & Styles | License | Loading Policy |
|---|---|---|---|---|
| **Display & Editorial Headings** | `Cormorant Garamond` | `400, 500, 600, 700` (normal + italic) | SIL OFL 1.1 | Preloaded critical font (`display: 'swap'`, latin subset) |
| **Body Prose & Interactive UI** | `Manrope` | `400, 500, 600, 700` | SIL OFL 1.1 | Preloaded critical font (`display: 'swap'`, latin subset) |
| **Tamil Script Localization** | `Noto Sans Tamil` | `400, 500, 600` | SIL OFL 1.1 | Unicode-range subset (`display: 'swap'`) |
| **Coordinates & Diagnostic Telemetry** | `IBM Plex Mono` | `400, 500` | SIL OFL 1.1 | Tabular numerals (`font-variant-numeric: tabular-nums`) |

---

## 2. Studio Fluid Type Scale (`clamp()`)

| Token | Element Role | Fluid Scale | Line Height | Tracking & Rules |
|---|---|---|---|---|
| `--text-hero` | Homepage Hero Display (`<h1>`) | `clamp(2.35rem, 6vw, 6.15rem)` (`37.6px`–`98.4px`) | `0.96` | `-0.03em`, `text-wrap: balance`, italic secondary phrase interplay |
| `--text-h1` | Inner Page `<h1>` | `clamp(2.35rem, 4.7vw, 4.45rem)` (`37.6px`–`71.2px`) | `1.03` | `-0.028em`, `text-wrap: balance` |
| `--text-h2` | Section Headings (`<h2>`) | `clamp(1.85rem, 3.35vw, 3.35rem)` (`29.6px`–`53.6px`) | `1.06` | `-0.025em`, `font-kerning: normal` |
| `--text-h3` | Subheadings (`<h3>`) | `clamp(1.32rem, 1.85vw, 1.95rem)` | `1.18` | `-0.015em` |
| `--text-body` | Patient Reading Prose | `clamp(1.02rem, 0.97rem + 0.25vw, 1.15rem)` (`16.3px`–`18.4px`) | `1.66` | `max-width: 62ch` (`prose-measure`), `text-wrap: pretty` |
| `--text-label` | Navigation & Structural Labels | `0.8125rem` (`13px`) | `1.35` | Clean sentence case by default (avoiding ALL-CAPS chrome) |
| `--text-mono` | Numeric Step Indices & Offsets | `0.75rem` (`12px`) | `1.4` | `tabular-nums` preventing jitter in CBCT/scan counters |

---

## 3. Kinetic SplitText Safeguards & Tamil Preservation

- **`KineticHeading.tsx`** (`src/components/typography/KineticHeading.tsx`): Dynamically loads `GSAP SplitText` after `document.fonts.ready` strictly for English headings approaching the viewport (`IntersectionObserver`), splitting into clean vertical line masks (`type: 'lines', mask: 'lines', aria: 'auto', autoSplit: true`) without ever hiding SSR `<h1>`/`<h2>` at `opacity: 0`.
- **Tamil Script Integrity:** Automatically detects `locale === 'ta'` or Unicode `\u0B80-\u0BFF` and skips DOM line splitting so Tamil vowel ligatures (`கொ`, `வேர்`, `சிகிச்சை`) remain completely intact cleanly.
- **Verification Specimen:** Checked visually and automatically at `/specimen` (`robots: noindex, nofollow`) across `320px`, `768px`, and `1440px`.

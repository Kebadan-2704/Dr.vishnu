# Route Inventory — Dr. Vishnu / Bellie Dental Clinic

**Total App Router Endpoints:** `35` build targets (`28` public HTML routes + `1` API handler + `6` metadata/asset/not-found routes).  
**URL Preservation Guarantee:** All existing public URLs MUST be preserved with zero breaking redirects or dropped SEO metadata.

| # | Route | Type | Source File | Primary Purpose & Key Modules |
|---|---|---|---|---|
| 1 | `/` | Static | `src/app/page.tsx` | Primary flagship editorial showcase (Hero, Identity Ledger, Doctor Profile, Expertise, 3D Tooth Explorer, Digital Diagnostics, Heritage Timeline, Philosophy, Bellie Dental Clinic, Family Legacy, Patient Journey, Insights, Gratitude, Contact/Map) |
| 2 | `/about` | Static | `src/app/about/page.tsx` | Long-form biography of Dr. Vishnu, sticky governed profile summary, 5 care principles |
| 3 | `/journey` | Static | `src/app/journey/page.tsx` | Chronological career & clinic heritage timeline + credential verification policy |
| 4 | `/expertise` | Static | `src/app/expertise/page.tsx` | Index of 5 clinical focus areas with technical schematics |
| 5 | `/expertise/root-canal-treatment` | SSG | `src/app/expertise/[slug]/page.tsx` | Endodontics educational dossier + embedded interactive 3D Tooth Anatomy Explorer |
| 6 | `/expertise/conservative-dentistry` | SSG | `src/app/expertise/[slug]/page.tsx` | Tooth preservation & minimally invasive restorative overview |
| 7 | `/expertise/dental-implants` | SSG | `src/app/expertise/[slug]/page.tsx` | Implant therapy overview + embedded interactive 3D Implant Explorer |
| 8 | `/expertise/digital-dentistry` | SSG | `src/app/expertise/[slug]/page.tsx` | Digital workflows overview + CBCT diagram + Optical Scan visualizer |
| 9 | `/expertise/restorative-dentistry` | SSG | `src/app/expertise/[slug]/page.tsx` | Crowns, bridges & occlusal rehabilitation overview |
| 10 | `/technology` | Static | `src/app/technology/page.tsx` | Clinical technologies (CBCT, Intraoral Scanning, Guided Surgery, Digital Planning, Sterilization) + CBCT + Scan + 3D Implant Explorer |
| 11 | `/legacy` | Static | `src/app/legacy/page.tsx` | Three-generation medical heritage (Dr. K. N. Sengottaiyan, Dr. K. S. Sridhar, Dr. Vishnu) |
| 12 | `/bellie-dental` | Static | `src/app/bellie-dental/page.tsx` | Late-1960s founding by Dr. Capt. R. Bellie, institutional record, 5 clinical facility zones |
| 13 | `/gallery` | Static | `src/app/gallery/page.tsx` | Authentic visual archive status & clinic photography slots |
| 14 | `/patient-resources` | Static | `src/app/patient-resources/page.tsx` | Hub linking Insights, FAQ, Appointment, 5-stage Consultation summary, and 3D Tooth Explorer |
| 15 | `/insights` | Static | `src/app/insights/page.tsx` | Patient education library (7 guides) |
| 16 | `/insights/understanding-root-canal-treatment` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 17 | `/insights/when-is-a-dental-implant-considered` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 18 | `/insights/what-is-cbct-imaging` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 19 | `/insights/what-is-an-intraoral-scanner` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 20 | `/insights/why-tooth-preservation-matters` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 21 | `/insights/understanding-sterilization-in-a-dental-practice` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 22 | `/insights/preparing-for-a-dental-consultation` | SSG | `src/app/insights/[slug]/page.tsx` | Patient guide + Article JSON-LD |
| 23 | `/faq` | Static | `src/app/faq/page.tsx` | Searchable bilingual FAQ accordion + English/Tamil dental glossary |
| 24 | `/appointment` | Static | `src/app/appointment/page.tsx` | Consultation callback request form (`AppointmentInquiryForm`) + scheduling rules |
| 25 | `/contact` | Static | `src/app/contact/page.tsx` | R.S. Puram clinic address, verified contact gate, privacy-first click-to-load OpenStreetMap |
| 26 | `/privacy` | Static | `src/app/privacy/page.tsx` | Data minimization, zero-PII logging, retention policy |
| 27 | `/medical-disclaimer` | Static | `src/app/medical-disclaimer/page.tsx` | Non-diagnostic education policy & emergency guidance |
| 28 | `/accessibility` | Static | `src/app/accessibility/page.tsx` | WCAG 2.2 AA commitment, reduced-motion, 2D fallbacks, Tamil support |
| 29 | `/api/appointment` | Dynamic API | `src/app/api/appointment/route.ts` | `POST` handler: salted SHA-256 IP rate limit (`5/10min`), Zod validation, honeypot, honest `503 PENDING_BACKEND_INTEGRATION` when unconfigured, `202` on Webhook/Resend delivery |
| 30 | `/sitemap.xml` | Static XML | `src/app/sitemap.ts` | Full sitemap covering all 28 public URLs |
| 31 | `/robots.txt` | Static TXT | `src/app/robots.ts` | Allows `/`, disallows `/api/` |
| 32 | `/icon` | Static PNG | `src/app/icon.tsx` | Dynamic 32×32 PNG monogram icon |
| 33 | `/opengraph-image` | Static PNG | `src/app/opengraph-image.tsx` | Dynamic 1200×630 OG card |
| 34 | `/_not-found` | Static | `src/app/not-found.tsx` | Custom 404 recovery page |

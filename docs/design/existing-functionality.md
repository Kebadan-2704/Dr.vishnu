# Existing Functionality & Business Rules Inventory

Every capability documented below MUST remain 100% functional and compliant throughout Project Ascension.

---

## 1. Content Governance & Healthcare Ethics Engine (`AGENTS.md` + `src/lib/governance.ts`)

1. **Single Sources of Truth:**
   - Doctor data in `src/config/doctor.ts` (`doctorGovernanceRecord`, `familyLegacyRecords`, `journeyMilestones`).
   - Clinic data in `src/config/clinic.ts` (`clinicGovernanceRecord`, `serviceScopeRegistry`).
   - Feature flags in `src/config/features.ts`.
   - Public components MUST read only via `getPublicDoctorProfile()` and `getPublicClinicProfile()`.
2. **Strict Publication Mode (`strictPublicationMode = true` by default):**
   - Suppresses unverified credentials (`BDS`, `MDS`), registration (`6352`), conflicting schools (`Saveetha` vs. `Aditya`), unverified years (`2001`, `2002`, `2004`, `24–25 years`), candidate surname (`Sridhar`), professional association, and conference recognition.
   - Suppresses unverified third-party ratings (`98% from 574 patient votes`).
   - Keeps `portraitSrc`, `officialLogoSrc`, `clinicPhotos` null/empty until real assets are provided.
   - Keeps `phone`, `whatsapp`, `email`, `workingHours`, `mapCoordinates` null until `.env.local` / verified config is supplied.
3. **Medical Disclaimers & Non-Claims:**
   - Zero "first in Coimbatore" or "zero infection risk" claims.
   - Explicit clinical-necessity framing for CBCT imaging.
   - `ClinicalReviewBanner` displayed on `/expertise/[slug]` and `/insights/[slug]`.

---

## 2. Interactive Patient Education Modules

1. **3D Tooth Anatomy Explorer (`ToothAnatomyExplorer.tsx` + `ToothAnatomyCanvas.tsx` + `ToothCrossSectionSvg.tsx`):**
   - Lazy-loaded via `next/dynamic(..., { ssr: false })` + `IntersectionObserver`.
   - Layer inspection: `Enamel`, `Dentin`, `Dental Pulp`, `Root Canals & Cementum`.
   - Controls: `Cross-Section: On/Off`, `2D Diagram Mode / 3D Explorer Mode`, Rotate Left/Right, Reset, clickable hotspots/tabs.
   - Automatic fallback to 2D interactive SVG when WebGL2 is unavailable, `prefers-reduced-motion: reduce` is enabled, or WebGL context loss occurs.
2. **3D Dental Implant Explorer (`ImplantExplorer.tsx` + `ImplantExplorerCanvas.tsx` + `ImplantDiagramSvg.tsx`):**
   - Lazy-loaded via `next/dynamic(..., { ssr: false })` + `IntersectionObserver`.
   - Exploded / Assembled toggle for `Crown`, `Abutment`, `Fixture` + 2D schematic fallback.
3. **CBCT Multiplanar Diagram (`CbctEducationalDiagram.tsx`):**
   - Switches between `Axial View`, `Sagittal View`, and `Coronal View`.
4. **Intraoral Optical Scan Visualizer (`DigitalScanVisualizer.tsx`):**
   - Interactive range scrubber (`0–100%`) demonstrating physical-to-mesh capture + reset/complete toggle.
5. **Searchable Bilingual FAQ & Dental Glossary (`FaqExplorer.tsx`):**
   - Real-time search across English and Tamil questions/answers + 5 topic filters + Radix accessible multi-accordion + 6-term English/Tamil glossary.

---

## 3. Bilingual English / Tamil Experience (`LocaleProvider` in `src/hooks/use-locale.tsx`)

- Persists locale preference (`en` / `ta`) in `localStorage` (`dr-vishnu-locale-v1`) via `useSyncExternalStore`.
- Updates `<html lang="en-IN">` / `<html lang="ta-IN">`.
- Switches header navigation, hero copy, section headings, patient journey titles, FAQ search/items, and appointment labels without breaking single-row desktop nav.

---

## 4. Appointment Callback Inquiry Workflow (`AppointmentInquiryForm.tsx` + `/api/appointment`)

- Client + server shared Zod schema (`src/lib/validation/appointment.ts`):
  - `name` (2–100 chars), `contactNumber` (>= 10 digits, 8–18 chars), optional `email`, `preferredDate` (>= today), `preferredTimePeriod` (`morning` | `evening` | `either`), optional `topic`, `preferredLanguage` (`en` | `ta`), `consentToContact === true`, honeypot `website` (`max(0)`).
- Server endpoint (`POST /api/appointment`):
  - Salted SHA-256 IP rate limiter (`5 requests / 10 min`, returns `429 RATE_LIMITED` + `Retry-After`).
  - Returns `400 VALIDATION_ERROR` without reflecting PII.
  - Returns honest `503 PENDING_BACKEND_INTEGRATION` (`validated: true`) when `APPOINTMENT_DELIVERY_PROVIDER` (`webhook` or `resend`) is unconfigured.
  - Zero PII logged in server errors or telemetry.

---

## 5. Privacy-First Contact Map & SEO Infrastructure

- `ClickToLoadMap.tsx` prevents third-party OpenStreetMap iframe requests until user click (and only when coordinates are verified); provides Google Maps directions search link (`directionsUrl`).
- JSON-LD schemas (`buildWebsiteJsonLd`, `buildDoctorPersonJsonLd`, `buildClinicJsonLd`, `buildBreadcrumbJsonLd`, `buildArticleJsonLd`) in `src/lib/seo/structured-data.ts`.
- Security headers + CSP (`next.config.ts`).

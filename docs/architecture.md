# System Architecture — Dr. Vishnu Portfolio

## 1. Architectural Overview

The application is structured around a **Server-First Next.js App Router** architecture combined with a **strict runtime content governance layer**:

```
[src/config/doctor.ts & clinic.ts] (Typed GovernedFact<T> records)
                │
                ▼
      [src/lib/governance.ts] (Strict filter blocking unverified credentials)
                │
                ▼
  [Next.js Server Components / Pages] ──► [JSON-LD Schema.org + Metadata]
                │
                ├──► [Lazy Client Islands]
                │       ├── SiteHeader (Radix Dialog + LocaleProvider)
                │       ├── ToothAnatomyExplorer (IntersectionObserver + dynamic Three.js + 2D SVG)
                │       ├── ImplantExplorer (dynamic Three.js + 2D SVG)
                │       ├── DigitalScanVisualizer & CbctEducationalDiagram
                │       ├── HeritageTimelineSection (GSAP ScrollTrigger progress line)
                │       └── AppointmentInquiryForm (React Hook Form + Zod)
                │
                ▼
   [POST /api/appointment]
      ├── Salted SHA-256 IP Rate Limiter (5 req / 10 min)
      ├── Zod Server Validation + Honeypot Check
      └── Delivery Adapter Guard (Honest 503 if unconfigured; Webhook/Resend when set)
```

---

## 2. Route Inventory (22 Route Patterns / 28 Rendered Paths)

- `/` — Editorial Homepage (Sections 01–17)
- `/about` — Long-form Biography & Governance Summary
- `/journey` — Chronological Career & Heritage Timeline
- `/expertise` & `/expertise/[slug]` — 5 Clinical Focus Areas (`root-canal-treatment`, `conservative-dentistry`, `dental-implants`, `digital-dentistry`, `restorative-dentistry`)
- `/technology` — Digital Workflows, CBCT Diagram, Scan Visualizer, Implant Explorer
- `/legacy` — Three-Generation Family Medical Values
- `/bellie-dental` — Five-Decade Clinic History & Facility Zones
- `/gallery` — Authentic Photography Asset Registry
- `/patient-resources` — Patient Education Hub
- `/insights` & `/insights/[slug]` — 7 Patient Education Guides with Review Governance
- `/faq` — Bilingual Searchable FAQ & Dental Glossary
- `/appointment` — Consultation Callback Inquiry Form
- `/contact` — Clinic Address, Pending Reception Notice & Click-to-Load Map
- `/privacy`, `/medical-disclaimer`, `/accessibility` — Compliance Pages
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image` — SEO & Social Sharing Endpoints

---

## 3. Data & Privacy Flows

- Zero database dependency is required for the static/educational launch phase.
- If the clinic approves persistent booking storage later, the `/api/appointment` delivery adapter supports plugging in a webhook, Resend transactional email, or row-level-secured PostgreSQL/Supabase insert behind `APPOINTMENT_DELIVERY_PROVIDER`.

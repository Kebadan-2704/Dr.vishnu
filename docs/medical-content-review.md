# Medical Content & Ethics Review — Dr. Vishnu Portfolio

## 1. Regulatory & Ethical Safeguards

This website serves a practicing dental surgeon in Coimbatore, Tamil Nadu, India and is designed around applicable dental ethics principles (including Dental Council of India / Indian Dental Association advertising and representation guidelines):

1. **No Unverified Qualifications or Specialist Claims**:
   - Candidate degrees (`BDS`, `MDS`), graduation years (`2001`, `2002`, `2004`), conflicting undergraduate college names (`Saveetha` vs. `Aditya`), registration number (`6352`), and years of experience (`24–25 years`) are excluded from public UI components via `src/lib/governance.ts`.
   - The candidate surname (`Sridhar`) is withheld from public display until explicitly confirmed.
2. **No Superiority, Guarantee, or Absolute Claims**:
   - Zero claims of being "the first in Coimbatore" to adopt CBCT or digital tools.
   - Zero claims of "zero infection risk", "painless guaranteed", or "100% success rate".
   - Explicit statement across Technology and Article sections that **CBCT imaging is selected strictly according to clinical necessity**, not routinely applied to every patient.
3. **No Fabricated Testimonials or Scraped Reviews**:
   - Public directory figures (e.g., `98% from 574 votes` on Practo) and quotes are **not** published.
   - `featureFlags.enablePatientFeedbackSection` defaults to `false`.
4. **Non-Diagnostic Educational Framing**:
   - Every treatment overview (`/expertise/*`), educational article (`/insights/*`), FAQ item (`/faq`), and 3D explorer clearly states that content is educational only and cannot substitute for an in-person clinical examination.
   - No AI diagnostic chatbot or clinical image upload exists on the site.

---

## 2. Clinical Review Status of Educational Assets

| Item | Route / Module | Clinical Review Status | Sign-Off Required From |
|---|---|---|---|
| Root Canal Treatment Overview | `/expertise/root-canal-treatment` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| Conservative Dentistry Overview | `/expertise/conservative-dentistry` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| Dental Implants Overview | `/expertise/dental-implants` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| Restorative Dentistry Overview | `/expertise/restorative-dentistry` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| Digital Dentistry Overview | `/expertise/digital-dentistry` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| 7 Patient Education Articles | `/insights/[slug]` | `PENDING_CLINICAL_REVIEW` | Dr. Vishnu |
| Interactive 3D Tooth Anatomy Explorer | `src/components/three/ToothAnatomyCanvas.tsx` | `PENDING_ANATOMICAL_REVIEW` | Dr. Vishnu |
| Interactive 3D Implant Explorer | `src/components/three/ImplantExplorerCanvas.tsx` | `PENDING_ANATOMICAL_REVIEW` | Dr. Vishnu |
| Doctor Biography Narrative | `/about`, `/journey` | `CLIENT_PROVIDED` | Dr. Vishnu |
| Philosophy Statement ("Perfection is a journey.") | Homepage & `/about` | `PROPOSED_EDITORIAL_THEME` | Dr. Vishnu |

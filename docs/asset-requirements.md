# Asset Requirements & Inventory — Dr. Vishnu Portfolio

Every asset path below corresponds to the workspace structure under `public/` and the governance checks in `src/config/doctor.ts` and `src/config/clinic.ts`.

## Strict Authenticity Rule

- **Zero fabricated portraits or AI-generated clinic interiors** may be placed in `public/images/` and represented as Dr. Vishnu, his family, or Bellie Dental Clinic.
- Until authentic photography and medically reviewed 3D assets are supplied, the application uses architectural typographic plates, bespoke procedural/annotated SVG clinical illustrations, and an interactive procedural educational tooth/implant visualization explicitly marked for pre-production anatomical review.

---

## Asset Inventory Matrix

| Asset Category | Target Path | Current Status | Usage | Requirements When Supplied |
|---|---|---|---|---|
| **Dr. Vishnu Primary Portrait** | `public/images/doctor/dr-vishnu-hero.webp` (+ `.avif`) | `NOT_PROVIDED` | Hero right frame & About page | Min 1600×2000px vertical editorial portrait, calm neutral backdrop |
| **Dr. Vishnu Editorial Portrait** | `public/images/doctor/dr-vishnu-clinic.webp` | `NOT_PROVIDED` | Meet the Doctor & Journey | Natural clinical setting portrait, color-graded cleanly |
| **Official Clinic Wordmark / Logo** | `public/icons/bellie-dental-logo.svg` | `NOT_PROVIDED` | Optional secondary header/footer mark | Monochrome vector SVG + dark-background variant |
| **Founder & Archival Photos** | `public/images/heritage/bellie-1960s-*.webp` | `NOT_PROVIDED` | Heritage Timeline & `/bellie-dental` | Scanned archival photos with explicit publication permission & captions |
| **Family Portraits** | `public/images/family/sengottaiyan.webp`, `sridhar.webp` | `NOT_PROVIDED` | `/legacy` & Homepage Section 11 | Signed family release required prior to upload |
| **Clinic Interior Photography** | `public/images/clinic/reception.webp`, `operatory.webp`, `sterilization.webp` | `NOT_PROVIDED` | `/bellie-dental` & `/gallery` | Actual clinic photographs only; min 1920px wide |
| **Equipment Photography** | `public/images/technology/cbct.webp`, `intraoral-scanner.webp` | `NOT_PROVIDED` | `/technology` & Homepage Section 07 | Real photographs of installed clinic units |
| **360° Clinic Panoramas** | `public/images/clinic/tour-*.jpg` | `NOT_PROVIDED` | Optional Virtual Clinic Tour | Equirectangular 2:1 panoramas if virtual tour is activated |
| **Medically Reviewed 3D Tooth GLB** | `public/models/molar-anatomy.glb` | `NOT_PROVIDED` | Interactive Tooth Anatomy Explorer | Draco/Meshopt compressed GLB with named layers (`enamel`, `dentin`, `pulp`, `roots`); currently served by custom procedural Three.js molar geometry + 2D clinical SVG fallback |
| **Medically Reviewed 3D Implant GLB** | `public/models/dental-implant.glb` | `NOT_PROVIDED` | Interactive Implant Explorer | Draco/Meshopt compressed GLB (`fixture`, `abutment`, `crown`); currently served by custom procedural Three.js implant assembly + 2D SVG fallback |
| **Social Sharing / OG Card** | Generated dynamically via Next.js `opengraph-image.tsx` | `IMPLEMENTED` | Social previews | Automatically reflects verified doctor & clinic text |
| **Bespoke Clinical Line SVGs** | Inline React SVG components in `src/components/medical/` | `IMPLEMENTED` | Expertise cards, Tooth 2D fallback, Scan-to-mesh, CBCT views | Crisp 1.25px vector diagrams grounded in our color tokens |

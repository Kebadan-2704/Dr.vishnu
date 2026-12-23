# AGENTS.md — Repository Engineering & Content Governance Contract

## 1. Non-Negotiable Healthcare Content Rules

1. **Central Governance Source of Truth**:
   - Doctor facts live in `src/config/doctor.ts`.
   - Clinic facts, contact endpoints, and technology statements live in `src/config/clinic.ts`.
   - Public components MUST read exclusively through `getPublicDoctorProfile()` and `getPublicClinicProfile()` in `src/lib/governance.ts`.
2. **Never Publish Unverified Credentials**:
   - Never display `BDS`, `MDS`, `6352`, graduation years (`2001`, `2002`, `2004`), surname `Sridhar`, conflicting college names (`Saveetha` vs. `Aditya`), or unverified years of experience (`24–25 years`) on public pages unless documentary proof updates their `status` to `'VERIFIED'` and `publiclyPublishable` to `true`.
3. **Never Fabricate Testimonials, Outcomes, or Assets**:
   - Never invent patient quotes, third-party ratings (`98%`, `574 votes`), "first in Coimbatore" claims, or "zero infection risk" guarantees.
   - Never add AI-generated portraits or stock interiors pretending to be Dr. Vishnu or Bellie Dental Clinic.
4. **Honest Form & Contact Integration**:
   - Keep `phone`, `whatsapp`, `email`, `workingHours`, and `mapCoordinates` null/pending until supplied in `.env.local` or `clinic.ts`.
   - `/api/appointment` must return `503 PENDING_BACKEND_INTEGRATION` if delivery credentials are unconfigured; never fake successful reception delivery.

---

## 2. Engineering & Performance Guardrails

- **Bundle Discipline**: Keep 3D Three.js/R3F bundles strictly behind `next/dynamic(..., { ssr: false })` + viewport `IntersectionObserver`. Every 3D explorer must maintain a synced 2D SVG + accessible text fallback.
- **No Dual Animation Engines**: Never attach both `motion/react` and `gsap` to the same DOM element.
- **PII Protection**: Never log request payloads, names, phone numbers, or raw IP addresses in API handlers or telemetry.
- **Verification**: After edits, run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, and `pnpm test:e2e`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

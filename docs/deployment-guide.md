# Production Deployment Guide

## 1. Pre-Deployment Mandatory Sign-Off Gate

Do **not** deploy to a public production custom domain until the following items in `docs/content-verification.md` and `docs/production-readiness.md` are closed:

1. Doctor signature on `docs/content-verification.md` confirming full name, degrees (`BDS` / `MDS`), college credentials, TNSDC registration, and offered clinical procedures.
2. Clinical review and dated approval on the 5 `/expertise/*` pages, 7 `/insights/*` articles, and 3D anatomical models.
3. Supply of authentic photography (`public/images/doctor/*`, `public/images/clinic/*`) and explicit family portrait permissions.
4. Official clinic telephone number, WhatsApp number, email address, working hours, and verified Google Business Profile coordinates.

---

## 2. Hosting & Environment Setup (Vercel / Node.js 24 LTS)

1. Push the verified repository to a private Git repository linked to Vercel (separate Preview and Production branches).
2. Configure environment variables in the Vercel dashboard (matching `.env.example`):
   - `NEXT_PUBLIC_SITE_URL=https://your-approved-domain.example`
   - `NEXT_PUBLIC_STRICT_PUBLICATION_MODE=true`
   - `NEXT_PUBLIC_CLINIC_PHONE`, `NEXT_PUBLIC_CLINIC_WHATSAPP`, `NEXT_PUBLIC_CLINIC_EMAIL`, `NEXT_PUBLIC_CLINIC_HOURS`
   - `NEXT_PUBLIC_CLINIC_LAT`, `NEXT_PUBLIC_CLINIC_LNG`, `NEXT_PUBLIC_CLINIC_MAPS_URL`
   - `APPOINTMENT_DELIVERY_PROVIDER` (`webhook` or `resend`) + associated credentials
   - `RATE_LIMIT_SALT` (strong random 32+ char secret)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (optional Search Console token)
3. Build command: `pnpm build` (uses Next.js 16.5.3 with Turbopack).
4. Enable HTTPS enforcement, automatic preview protection, and verify `sitemap.xml` and `robots.txt` after DNS propagation.

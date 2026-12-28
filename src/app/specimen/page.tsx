import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Typography & Design System Specimen',
  description:
    'Internal design-system specimen verifying fluid scale, contrast tokens, architectural grid, and multilingual parity.',
  alternates: { canonical: '/specimen' },
  robots: { index: false, follow: false },
};

const tokens = [
  { token: '--surface-ground', hex: '#F8F8F6', label: 'Mineral Alabaster' },
  { token: '--surface-subtle', hex: '#EFECE5', label: 'Warm Travertine Silk' },
  { token: '--surface-elevated', hex: '#FFFFFF', label: 'Pure Porcelain' },
  { token: '--ink-brand', hex: '#0D1E33', label: 'Sovereign Sapphire' },
  { token: '--surface-studio', hex: '#081423', label: 'Abyssal Studio' },
  { token: '--ink-accent', hex: '#7A5B28', label: 'Accessible Brass Ink' },
  { token: '--color-bronze', hex: '#B89352', label: 'Champagne Brass' },
] as const;

export default function SpecimenPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Design Specimen', path: '/specimen' },
        ]}
        eyebrow="Internal QA Specimen"
        title="Typography & Token Specimen"
        lead="Verifying fluid Cormorant Garamond and Manrope hierarchy, Tamil script legibility, hairline structure, and surface contrast across viewports."
        folioCode="SPECIMEN · NOINDEX"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-16">
          <div className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            <div className="py-8 space-y-2">
              <MonoTelemetry className="text-[#7A5B28]">
                HERO DISPLAY · clamp(2.35rem, 6vw, 6.15rem) · Cormorant Garamond
              </MonoTelemetry>
              <p className="font-serif text-[length:var(--text-hero)] font-medium leading-[0.98] tracking-[-0.03em] text-[#0D1E33]">
                A legacy of care.
              </p>
            </div>

            <div className="py-8 space-y-2">
              <MonoTelemetry className="text-[#7A5B28]">
                PAGE H1 · clamp(2.35rem, 4.7vw, 4.45rem)
              </MonoTelemetry>
              <p className="font-serif text-[length:var(--text-h1)] font-medium leading-[1.03] tracking-[-0.025em] text-[#0D1E33]">
                Precision dentistry in R.S. Puram.
              </p>
            </div>

            <div className="py-8 space-y-2">
              <MonoTelemetry className="text-[#7A5B28]">
                SECTION H2 · clamp(1.85rem, 3.35vw, 3.35rem)
              </MonoTelemetry>
              <h2 className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-[#0D1E33]">
                Disciplined endodontics centered on natural tooth preservation.
              </h2>
            </div>

            <div className="py-8 space-y-2">
              <MonoTelemetry className="text-[#7A5B28]">
                BODY COPY · Manrope · clamp(1.02rem, 0.97rem + 0.25vw, 1.15rem) · 62ch measure
              </MonoTelemetry>
              <p className="text-[length:var(--text-body)] leading-[1.66] text-[#16202C] prose-measure">
                Clear, unhurried dialogue sits at the center of every consultation at Bellie Dental Clinic in Coimbatore—ensuring patients understand anatomical options before deciding on care.
              </p>
            </div>

            <div className="py-8 space-y-2">
              <MonoTelemetry className="text-[#7A5B28]">
                TAMIL SCRIPT PARITY · Noto Sans Tamil
              </MonoTelemetry>
              <p lang="ta" className="text-lg leading-relaxed text-[#0D1E33] prose-measure">
                அக்கறையின் பாரம்பரியம். நாளைய மருத்துவப் பார்வை. இயற்கைப் பற்களைப் பாதுகாக்கும் துல்லியமான பல் மருத்துவம்.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <MonoTelemetry className="text-[#7A5B28]">SURFACE &amp; INK PALETTE</MonoTelemetry>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-[var(--hairline-light-strong)]">
              {tokens.map((t) => (
                <div
                  key={t.token}
                  className="border-r border-b border-[var(--hairline-light-strong)] bg-white p-4 space-y-3"
                >
                  <div
                    className="h-16 w-full border border-[var(--hairline-light)]"
                    style={{ backgroundColor: t.hex }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0D1E33]">{t.label}</p>
                    <MonoTelemetry className="block text-[#4B5866] mt-0.5">{t.hex}</MonoTelemetry>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Typography & Design System Specimen',
  description: 'Internal design-system specimen verifying fluid scale, contrast tokens, and multilingual parity.',
  robots: { index: false, follow: false },
};

const tokens = [
  { token: '--surface-ground', hex: '#F5F3ED', label: 'Porcelain Ivory' },
  { token: '--surface-subtle', hex: '#ECE8DD', label: 'Warm Travertine' },
  { token: '--surface-elevated', hex: '#FAF8F3', label: 'Pure Parchment' },
  { token: '--ink-brand', hex: '#123D3A', label: 'Surgical Teal' },
  { token: '--surface-studio', hex: '#102523', label: 'Midnight Forest' },
  { token: '--color-bronze', hex: '#B49A70', label: 'Champagne Bronze' },
  { token: '--color-sage', hex: '#C9D8D3', label: 'Clinical Sage' },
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
        lead="Verifying fluid typography scales, line measures, tabular numerals, Tamil script harmony, and color contrast across viewports."
        folioCode="SPECIMEN · NOINDEX"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-14">
          {/* Type Scale Specimen */}
          <div className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            <div className="py-6 space-y-2">
              <MonoTelemetry className="text-[#6B5836]">
                HERO DISPLAY · clamp(2.85rem, 6.1vw, 5.75rem) · Cormorant Garamond
              </MonoTelemetry>
              <p className="font-serif text-[length:var(--text-hero)] font-medium leading-[1.01] tracking-[-0.026em] text-[#123D3A]">
                A legacy of care.
              </p>
            </div>

            <div className="py-6 space-y-2">
              <MonoTelemetry className="text-[#6B5836]">
                PAGE H1 · clamp(2.35rem, 4.4vw, 4.25rem)
              </MonoTelemetry>
              <p className="font-serif text-[length:var(--text-h1)] font-medium leading-[1.04] text-[#123D3A]">
                Beyond dentistry, a commitment to care.
              </p>
            </div>

            <div className="py-6 space-y-2">
              <MonoTelemetry className="text-[#6B5836]">
                SECTION H2 · clamp(1.95rem, 3.2vw, 3.25rem)
              </MonoTelemetry>
              <h2 className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]">
                Thoughtful dentistry centered on tooth preservation.
              </h2>
            </div>

            <div className="py-6 space-y-2">
              <MonoTelemetry className="text-[#6B5836]">
                BODY COPY · clamp(1.0625rem, 0.96rem + 0.28vw, 1.1875rem) · 64ch measure
              </MonoTelemetry>
              <p className="text-[length:var(--text-body)] leading-[1.65] text-[#202523] prose-measure">
                Clear, unhurried dialogue sits at the center of every consultation at Bellie Dental Clinic in Coimbatore—ensuring patients understand anatomical options before deciding on care.
              </p>
            </div>

            <div className="py-6 space-y-2">
              <MonoTelemetry className="text-[#6B5836]">
                TAMIL PARITY · Noto Sans Tamil
              </MonoTelemetry>
              <p lang="ta" className="text-lg leading-relaxed text-[#123D3A] prose-measure">
                அக்கறையின் பாரம்பரியம். நாளைய மருத்துவப் பார்வை. இயற்கைப் பற்களைப் பாதுகாக்கும் துல்லியமான பல் மருத்துவம்.
              </p>
            </div>
          </div>

          {/* Palette Matrix */}
          <div className="space-y-4">
            <MonoTelemetry className="text-[#6B5836]">COLOR TOKENS</MonoTelemetry>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {tokens.map((t) => (
                <div key={t.token} className="border border-[var(--hairline-light-strong)] bg-white p-3 rounded-[2px] space-y-2">
                  <div
                    className="h-14 w-full border border-[var(--hairline-light)]"
                    style={{ backgroundColor: t.hex }}
                  />
                  <p className="text-xs font-semibold text-[#123D3A]">{t.label}</p>
                  <MonoTelemetry className="block text-[#4E5955]">{t.hex}</MonoTelemetry>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

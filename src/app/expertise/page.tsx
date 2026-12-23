import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { expertiseAreas } from '@/content/expertise/areas';
import { ExpertiseIllustration } from '@/components/medical/ClinicalIllustrations';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Clinical Expertise',
  description:
    'Explore clinical areas of interest including root canal treatment, conservative dentistry, dental implants, restorative care, and digital dentistry at Bellie Dental Clinic, Coimbatore.',
  alternates: { canonical: '/expertise' },
};

export default function ExpertisePage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Clinical Expertise', path: '/expertise' },
        ]}
        eyebrow="Areas of Clinical Interest"
        tamilEyebrow="மருத்துவக் கவனத் துறைகள்"
        title="Clinical Expertise"
        tamilTitle="மருத்துவ நிபுணத்துவத் துறைகள்"
        lead="Patient-centered focus across endodontics, tooth preservation, restorative rehabilitation, implant planning, and digital diagnostic support."
        tamilLead="வேர் சிகிச்சை, இயற்கைப் பல் பாதுகாப்பு, சீரமைப்பு மருத்துவம், இம்பிளான்ட் திட்டமிடல் மற்றும் டிஜிட்டல் பரிசோதனை."
        folioCode="INDEX · 05 DISCIPLINES"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-10">
          <div className="border-l-2 border-[#B49A70] bg-[#FAF8F3] px-5 py-4 text-sm text-[#202523]">
            <strong>Educational Scope Notice:</strong> The clinical areas below explain general treatment philosophy at Bellie Dental Clinic. Specific treatment suitability is recommended solely after an in-person clinical evaluation.
          </div>

          <div className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {expertiseAreas.map((area, idx) => (
              <article
                key={area.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 bg-[#FAF8F3] border border-[var(--hairline-light-strong)] rounded-[2px] p-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--hairline-light)]">
                    <MonoTelemetry className="text-[#6B5836]">
                      FIG 0{idx + 1}
                    </MonoTelemetry>
                    <MonoTelemetry className="text-[#4E5955]">
                      {area.shortLabel}
                    </MonoTelemetry>
                  </div>
                  <ExpertiseIllustration slug={area.slug} />
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MonoTelemetry className="text-[#6B5836]">
                      0{idx + 1}
                    </MonoTelemetry>
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                      {area.shortLabel}
                    </p>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#123D3A] font-medium leading-[1.12]">
                    {area.title}
                  </h2>
                  <p className="text-sm font-medium text-[#6B5836]">
                    {area.tamilTitle}
                  </p>
                  <p className="text-base leading-relaxed text-[#202523] prose-measure">
                    {area.editorialLead}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/expertise/${area.slug}`}
                      className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
                    >
                      <span>Read educational overview</span>
                      <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

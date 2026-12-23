import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { clinicGovernanceRecord } from '@/config/clinic';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { ImplantExplorer } from '@/components/three/ImplantExplorer';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Digital Dentistry & Technology',
  description:
    'Learn how CBCT imaging, intraoral scanning, digitally guided implant planning, and structured sterilization support patient care at Bellie Dental Clinic, Coimbatore.',
  alternates: { canonical: '/technology' },
};

export default function TechnologyPage() {
  const technologies = clinicGovernanceRecord.technologies.value;

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Technology', path: '/technology' },
        ]}
        eyebrow="Digital Dentistry"
        tamilEyebrow="டிஜிட்டல் பல் மருத்துவம்"
        title="Technology in the service of care."
        tamilTitle="அக்கறைக்குத் துணைநிற்கும் தொழில்நுட்பம்"
        lead="How selective 3D imaging, optical intraoral scanning, and guided planning clarify anatomy and support transparent conversations—without substituting for clinical judgment."
        tamilLead="மருத்துவரின் நேரடிப் பரிசோதனைக்குத் துணையாக CBCT 3D ஸ்கேன், ஒளி ஸ்கேனர் மற்றும் வழிகாட்டப்பட்ட திட்டமிடல் எவ்வாறு பயன்படுகின்றன."
        folioCode="WORKFLOW · 05 INSTRUMENTS"
      />

      <section className="editorial-section space-y-16">
        {/* 5-item Asymmetric Architectural Specification Ledger (replaces orphan 3+2 grid) */}
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <MonoTelemetry className="text-[#6B5836]">
              DIAGNOSTIC DISCIPLINES
            </MonoTelemetry>
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium leading-[1.12]">
              Guided by clinical necessity, not routine protocol.
            </h2>
            <p className="text-sm leading-relaxed text-[#4E5955]">
              Equipment photographs and specific manufacturer specifications are published only after direct verification from Bellie Dental Clinic.
            </p>
          </div>

          <ol className="lg:col-span-8 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {technologies.map((item, idx) => (
              <li
                key={item.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <MonoTelemetry className="text-[#6B5836]">
                    0{idx + 1}
                  </MonoTelemetry>
                  <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                    {item.name}
                  </h3>
                </div>
                <div className="md:col-span-7 space-y-2">
                  <p className="text-[15px] leading-relaxed text-[#202523]">
                    {item.plainDescription}
                  </p>
                  <p className="text-xs text-[#6B5836] font-medium">
                    {item.clinicalNeedNote}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="editorial-container space-y-10">
          <CbctEducationalDiagram />
          <DigitalScanVisualizer />
        </div>

        <div className="bg-[#102523] py-14 border-y border-[var(--hairline-dark)]">
          <div className="editorial-container space-y-6">
            <div className="max-w-2xl space-y-2">
              <MonoTelemetry className="text-[#DECAA6]">
                GUIDED PROSTHETIC &amp; IMPLANT VISUALIZATION
              </MonoTelemetry>
              <h2 className="font-serif text-3xl text-white font-medium">
                Dental Implant Component Explorer
              </h2>
              <p className="text-sm text-[#C9D8D3]">
                Inspect how a dental implant fixture, abutment, and custom crown fit together after guided digital planning.
              </p>
            </div>
            <ImplantExplorer />
          </div>
        </div>

        <div className="editorial-container grid grid-cols-1 md:grid-cols-2 gap-6">
          <AuthenticAssetPlaceholder
            title="CBCT Imaging Suite"
            caption="Authentic clinic hardware photograph and system specification awaiting supply from Bellie Dental Clinic."
            referenceCode="EQUIPMENT PLATE 01"
            aspectClass="aspect-[16/9]"
          />
          <AuthenticAssetPlaceholder
            title="Intraoral Optical Scanner"
            caption="Authentic scanner installation photograph awaiting supply from Bellie Dental Clinic."
            referenceCode="EQUIPMENT PLATE 02"
            aspectClass="aspect-[16/9]"
          />
        </div>
      </section>
    </>
  );
}

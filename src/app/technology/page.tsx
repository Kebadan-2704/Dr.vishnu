import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { clinicGovernanceRecord } from '@/config/clinic';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { ImplantExplorer } from '@/components/three/ImplantExplorer';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';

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
        title="Technology in the service of care."
        lead="How selective 3D imaging, optical intraoral scanning, and guided planning clarify anatomy and support transparent conversations—without substituting for clinical judgment."
      />

      <section className="editorial-section space-y-16">
        <div className="editorial-container space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((item) => (
              <article
                key={item.id}
                className="border border-[var(--hairline-light-strong)] bg-white p-6 rounded-[4px] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                    {item.name}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#202523]">
                    {item.plainDescription}
                  </p>
                </div>
                <p className="pt-3 border-t border-[var(--hairline-light)] text-xs text-[#6B5836] font-medium">
                  {item.clinicalNeedNote}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AuthenticAssetPlaceholder
              title="CBCT Imaging Unit"
              caption="Actual equipment photograph and system make/model awaiting supply from Bellie Dental Clinic."
              referenceCode="EQUIPMENT PHOTO PENDING"
              aspectClass="aspect-[16/10]"
            />
            <AuthenticAssetPlaceholder
              title="Intraoral Optical Scanner"
              caption="Actual clinical scanner photograph and system specification awaiting supply from Bellie Dental Clinic."
              referenceCode="EQUIPMENT PHOTO PENDING"
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>

        <div className="editorial-container space-y-10">
          <CbctEducationalDiagram />
          <DigitalScanVisualizer />
        </div>

        <div className="bg-[#102523] py-14 border-y border-[var(--hairline-dark)]">
          <div className="editorial-container space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
                Guided Prosthetic &amp; Implant Visualization
              </p>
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
      </section>
    </>
  );
}

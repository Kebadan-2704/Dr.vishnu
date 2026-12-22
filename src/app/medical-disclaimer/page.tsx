import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: 'Medical Disclaimer',
  description:
    'Medical education disclaimer clarifying that website materials and interactive 3D models do not provide diagnosis or replace in-person dental care.',
  alternates: { canonical: '/medical-disclaimer' },
};

export default function MedicalDisclaimerPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Medical Disclaimer', path: '/medical-disclaimer' },
        ]}
        eyebrow="Clinical Ethics & Scope"
        title="Medical Disclaimer"
        lead="All written guides, anatomical illustrations, and interactive visualizations on this site are provided solely for general patient education."
      />

      <section className="editorial-section">
        <div className="editorial-container max-w-3xl space-y-8 text-[17px] leading-relaxed text-[#202523]">
          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              Educational Purpose Only — No Online Diagnosis
            </h2>
            <p>
              Information presented across this website regarding root canal treatment, conservative dentistry, restorative care, dental implants, CBCT imaging, intraoral scanning, and sterilization protocols does not constitute medical advice, clinical diagnosis, or a treatment recommendation for any specific individual.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              Individual Clinical Assessment Required
            </h2>
            <p>
              Every patient’s tooth structure, medical history, bone anatomy, and symptom profile are unique. Determining whether root canal preservation, restorative repair, implant therapy, or 3D imaging is appropriate requires an in-person examination by a qualified dental surgeon.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              No Guaranteed Outcomes &amp; Urgent Care
            </h2>
            <p>
              Biological healing depends on multiple individual health and maintenance factors; therefore, no website page or interactive model implies guaranteed clinical outcomes or zero clinical risk. If you experience severe facial swelling, uncontrolled bleeding, or acute dental trauma, seek immediate in-person emergency dental or hospital attention rather than waiting for an online callback form.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

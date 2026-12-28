import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { FaqExplorer } from '@/components/sections/FaqExplorer';
import { FaqConsultationSidebarNote } from '@/components/sections/FaqConsultationSidebarNote';
import { clinicFaqs } from '@/content/faq/faqs';
import { getPublicClinicProfile } from '@/lib/governance';
import { buildFaqJsonLd } from '@/lib/seo/structured-data';

export const metadata: Metadata = {
  title: 'Clinic FAQ | Bellie Dental Clinic',
  description:
    'Search clinic answers on booking appointments, CBCT 3D scans, root canal treatment, and visit preparation in English and Tamil.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  const faqLd = buildFaqJsonLd(clinicFaqs);
  const clinic = getPublicClinicProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
        eyebrow="Clinic Information Assistant"
        tamilEyebrow="கிளினிக் தகவல் வழிகாட்டி"
        title="Frequently Asked Questions"
        tamilTitle="அடிக்கடி கேட்கப்படும் கேள்விகள்"
        lead="Search common answers about visiting Bellie Dental Clinic in R.S. Puram, diagnostic imaging, and appointment preparation in English and Tamil."
        tamilLead="பெல்லி டென்டல் கிளினிக் வருகை, பரிசோதனைக் கருவிகள் மற்றும் ஆலோசனைத் தயாரிப்பு குறித்த கேள்விகளும் தமிழ் & ஆங்கிலப் பதில்களும்."
        folioCode="FAQ · ENGLISH / தமிழ்"
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <FaqExplorer />
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <FaqConsultationSidebarNote directionsUrl={clinic.directionsUrl} />
          </aside>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  );
}

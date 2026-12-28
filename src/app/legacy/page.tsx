import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { LegacyContent } from '@/components/views/LegacyContent';
import { getPublicDoctorProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'Family Medical Legacy',
  description:
    'Honoring three generations of ethical medical values with Dr. K. N. Sengottaiyan, Dr. K. S. Sridhar, and Dr. Vishnu in Coimbatore.',
  alternates: { canonical: '/legacy' },
};

export default function LegacyPage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Family Legacy', path: '/legacy' },
        ]}
        eyebrow="Three Generations of Service"
        tamilEyebrow="மூன்று தலைமுறை மருத்துவ சேவை"
        title="Family Medical Legacy"
        tamilTitle="குடும்ப மருத்துவ மரபு"
        lead="Ethical clinical care rarely begins in isolation. Dr. Vishnu’s perspective on medical responsibility is rooted in the example set by his grandfather and father."
        tamilLead="தலைமுறைகளாகத் தொடரும் மருத்துவ அறநெறி — மருத்துவர் விஷ்ணுவின் தாத்தா மற்றும் தந்தையின் வழிகாட்டுதலில் உருவான சேவை மனப்பான்மை."
        folioCode="HERITAGE · 03 GENERATIONS"
      />

      <LegacyContent
        familyLegacy={doctor.familyLegacy}
        portraitSrc={doctor.portraitSrc}
      />
    </>
  );
}

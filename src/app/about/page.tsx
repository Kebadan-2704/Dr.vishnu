import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { AboutContent } from '@/components/views/AboutContent';
import { getPublicDoctorProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'About Dr. Vishnu | Coimbatore',
  description:
    'Meet Dr. Vishnu at Bellie Dental Clinic, R.S. Puram, Coimbatore—focusing on root canal therapy, natural tooth preservation, and patient-first care.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Dr. Vishnu', path: '/about' },
        ]}
        eyebrow="Personal Medical Portfolio"
        tamilEyebrow="தனிப்பட்ட மருத்துவ அறிமுகம்"
        title="About Dr. Vishnu"
        tamilTitle="மருத்துவர் விஷ்ணு பற்றி"
        lead="Dental Surgeon practicing at Bellie Dental Clinic, Coimbatore—dedicated to thoughtful evaluation, natural tooth preservation, and patient-centered care."
        tamilLead="கோவை பெல்லி டென்டல் கிளினிக்கில் பணியாற்றும் பல் அறுவை சிகிச்சை நிபுணர் — இயற்கைப் பல் பாதுகாப்பு மற்றும் நோயாளர் நலன் சார்ந்த சிகிச்சையில் அர்ப்பணிப்பு."
        folioCode="PORTFOLIO · BIOGRAPHY"
      />

      <AboutContent
        workingName={doctor.workingName}
        profession={doctor.profession}
        clinicalFocusAreas={doctor.clinicalFocusAreas}
        portraitSrc={doctor.portraitSrc}
      />
    </>
  );
}

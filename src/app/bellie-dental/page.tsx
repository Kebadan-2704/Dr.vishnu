import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { BellieDentalContent } from '@/components/views/BellieDentalContent';
import { getPublicClinicProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'Bellie Dental Clinic',
  description:
    'Visit Bellie Dental Clinic on Cowley Brown Rd, R.S. Puram, Coimbatore—founded in the late 1960s by Dr. Capt. R. Bellie and serving families for five decades.',
  alternates: { canonical: '/bellie-dental' },
};

export default function BellieDentalPage() {
  const clinic = getPublicClinicProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Bellie Dental Clinic', path: '/bellie-dental' },
        ]}
        eyebrow="Established Late 1960s · R.S. Puram, Coimbatore"
        tamilEyebrow="1960-களில் நிறுவப்பட்டது · ஆர்.எஸ். புரம், கோவை"
        title="Bellie Dental Clinic"
        tamilTitle="பெல்லி டென்டல் கிளினிக்"
        lead="More than five decades of continuity in dental care—founded by Dr. Capt. R. Bellie and carried forward by Dr. Vishnu with contemporary diagnostic and sterilization standards."
        tamilLead="டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் 1960-களில் நிறுவப்பட்டு, ஐந்து தசாப்தங்களுக்கும் மேலாக கோவையில் தொடரும் நம்பிக்கையான பல் மருத்துவ சேவை."
        folioCode="CLINIC · EST. LATE 1960S"
      />

      <BellieDentalContent
        founder={clinic.founder}
        establishedEra={clinic.establishedEra}
        heritageSpan={clinic.heritageSpan}
        addressFormatted={clinic.address?.formatted}
        directionsUrl={clinic.directionsUrl}
      />
    </>
  );
}

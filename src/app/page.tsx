import React from 'react';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';
import { HeroSection } from '@/components/sections/HeroSection';
import { IdentityStrip } from '@/components/sections/IdentityStrip';
import { MeetDoctorSection } from '@/components/sections/MeetDoctorSection';
import { BellieClinicSection } from '@/components/sections/BellieClinicSection';
import { ClinicPanoramaSection } from '@/components/sections/ClinicPanoramaSection';
import { HeritageContinuityBand } from '@/components/sections/HeritageContinuityBand';
import { HomeFaqPreviewSection } from '@/components/sections/HomeFaqPreviewSection';
import { ContactConsultationSection } from '@/components/sections/ContactConsultationSection';
import { clinicFaqs } from '@/content/faq/faqs';
import { buildFaqJsonLd } from '@/lib/seo/structured-data';

const HOME_FAQ_IDS = new Set([
  'confirming-appointment',
  'clinic-location',
  'root-canal-purpose',
  'cbct-every-patient',
]);

export default function HomePage() {
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();
  const homeFaqLd = buildFaqJsonLd(
    clinicFaqs.filter((item) => HOME_FAQ_IDS.has(item.id))
  );

  return (
    <>
      <HeroSection
        portraitSrc={doctor.portraitSrc}
        clinicPhone={clinic.phone}
        directionsUrl={clinic.directionsUrl}
      />
      <IdentityStrip />
      <MeetDoctorSection philosophyStatement={doctor.philosophyStatement} />
      <BellieClinicSection />
      <ClinicPanoramaSection />
      <HeritageContinuityBand />
      <HomeFaqPreviewSection />
      <ContactConsultationSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }}
      />
    </>
  );
}

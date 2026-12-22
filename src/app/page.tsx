import React from 'react';
import { getPublicDoctorProfile } from '@/lib/governance';
import { HeroSection } from '@/components/sections/HeroSection';
import { IdentityStrip } from '@/components/sections/IdentityStrip';
import { MeetDoctorSection } from '@/components/sections/MeetDoctorSection';
import { ExpertiseShowcaseSection } from '@/components/sections/ExpertiseShowcaseSection';
import { DentalAnatomySection } from '@/components/sections/DentalAnatomySection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { HeritageTimelineSection } from '@/components/sections/HeritageTimelineSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { BellieClinicSection } from '@/components/sections/BellieClinicSection';
import { FamilyLegacySection } from '@/components/sections/FamilyLegacySection';
import { PatientJourneySection } from '@/components/sections/PatientJourneySection';
import { PatientEducationSection } from '@/components/sections/PatientEducationSection';
import { GratitudeSection } from '@/components/sections/GratitudeSection';
import { ContactConsultationSection } from '@/components/sections/ContactConsultationSection';
import { featureFlags } from '@/config/features';

export default function HomePage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <HeroSection portraitSrc={doctor.portraitSrc} />
      <IdentityStrip />
      <MeetDoctorSection
        philosophyStatement={doctor.philosophyStatement}
        portraitSrc={doctor.portraitSrc}
      />
      <ExpertiseShowcaseSection />
      {featureFlags.enable3DToothExplorer && <DentalAnatomySection />}
      <TechnologySection />
      <HeritageTimelineSection milestones={doctor.timelineMilestones} />
      <PhilosophySection />
      <BellieClinicSection />
      <FamilyLegacySection members={doctor.familyLegacy} />
      <PatientJourneySection />
      <PatientEducationSection />
      <GratitudeSection />
      <ContactConsultationSection />
    </>
  );
}

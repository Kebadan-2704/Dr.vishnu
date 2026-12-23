import React from 'react';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';
import { SiteFooterClient } from '@/components/layout/SiteFooterClient';

export function SiteFooter() {
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();
  const currentYear = new Date().getFullYear();

  return (
    <SiteFooterClient
      workingName={doctor.workingName}
      profession={doctor.profession}
      approvedQualifications={doctor.approvedQualifications}
      clinicName={clinic.name}
      address={clinic.address}
      workingHours={clinic.workingHours}
      currentYear={currentYear}
    />
  );
}

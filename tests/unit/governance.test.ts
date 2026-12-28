import { describe, expect, it } from 'vitest';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';
import { doctorGovernanceRecord } from '@/config/doctor';
import { featureFlags } from '@/config/features';

describe('Doctor and Clinic Content Governance', () => {
  it('withholds unverified credentials, surname, registration, and conflicting schools publicly', () => {
    const profile = getPublicDoctorProfile();
    expect(profile.workingName).toBe('Dr. Vishnu');
    expect(profile.workingName).not.toContain('Sridhar');
    expect(profile.profession).toBe('Dental Surgeon');
    expect(profile.approvedQualifications).toBeNull();
    expect(profile.approvedSpecialization).toBeNull();
    expect(profile.approvedRegistration).toBeNull();
    expect(profile.approvedYearsOfExperience).toBeNull();
    expect(profile.approvedAssociation).toBeNull();
    expect(profile.portraitSrc).toBe('/images/doctor/dr-vishnu-portrait.webp');
    expect(profile.clinicalFocusAreas).toContain('Root canal treatment');
    expect(profile.familyLegacy.map((m) => m.name)).toEqual([
      'Dr. K. N. Sengottaiyan',
      'Dr. K. S. Sridhar',
      'Dr. Vishnu',
    ]);
  });

  it('tracks conflicting and pending facts explicitly in internal governance record', () => {
    expect(doctorGovernanceRecord.surnameCandidate.status).toBe('PENDING_VERIFICATION');
    expect(doctorGovernanceRecord.surnameCandidate.publiclyPublishable).toBe(false);
    expect(doctorGovernanceRecord.undergraduateEducationCandidate.status).toBe('CONFLICTING');
    expect(doctorGovernanceRecord.undergraduateEducationCandidate.publiclyPublishable).toBe(false);
    expect(doctorGovernanceRecord.registrationCandidate.value.number).toBe('6352');
    expect(doctorGovernanceRecord.registrationCandidate.publiclyPublishable).toBe(false);
  });

  it('never fabricates clinic contact channels or ratings when unconfigured', () => {
    const clinic = getPublicClinicProfile();
    expect(clinic.name).toBe('Bellie Dental Clinic');
    expect(clinic.founder).toBe('Dr. Capt. R. Bellie');
    expect(clinic.address?.city).toBe('Coimbatore');
    expect(clinic.clinicPhotos.length).toBeGreaterThanOrEqual(4);
    expect(clinic.phone).toBeNull();
    expect(clinic.whatsapp).toBeNull();
    expect(clinic.email).toBeNull();
    expect(clinic.workingHours).toBeNull();
    expect(clinic.mapCoordinates).toBeNull();
    expect(featureFlags.enablePatientFeedbackSection).toBe(false);
  });
});

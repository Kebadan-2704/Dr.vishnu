import { clinicGovernanceRecord, serviceScopeRegistry } from '@/config/clinic';
import {
  doctorGovernanceRecord,
  familyLegacyRecords,
  journeyMilestones,
} from '@/config/doctor';
import { featureFlags } from '@/config/features';
import type { GovernedFact } from '@/types/governance';

/**
 * Resolves a governed fact for public display.
 * When strictPublicationMode is enabled (default), returns null unless
 * publiclyPublishable is true AND unverified medical credentials are excluded.
 */
export function resolvePublicFact<T>(fact: GovernedFact<T>): T | null {
  if (!fact.publiclyPublishable) {
    return null;
  }
  if (
    featureFlags.strictPublicationMode &&
    (fact.status === 'PENDING_VERIFICATION' ||
      fact.status === 'CONFLICTING' ||
      fact.status === 'NOT_PROVIDED')
  ) {
    return null;
  }
  return fact.value;
}

export function getPublicDoctorProfile() {
  const workingName = resolvePublicFact(doctorGovernanceRecord.workingName) ?? 'Dr. Vishnu';
  const profession = resolvePublicFact(doctorGovernanceRecord.profession) ?? 'Dental Surgeon';
  const qualifications = resolvePublicFact(doctorGovernanceRecord.qualificationsCandidate);
  const specialization = resolvePublicFact(doctorGovernanceRecord.specializationCandidate);
  const registration = resolvePublicFact(doctorGovernanceRecord.registrationCandidate);
  const yearsOfExperience = resolvePublicFact(doctorGovernanceRecord.yearsOfExperienceCandidate);
  const association = resolvePublicFact(doctorGovernanceRecord.professionalAssociationCandidate);
  const clinicalFocusAreas =
    resolvePublicFact(doctorGovernanceRecord.clinicalFocusAreas) ?? [];
  const portraitSrc = resolvePublicFact(doctorGovernanceRecord.portraitAsset);
  const philosophyStatement =
    resolvePublicFact(doctorGovernanceRecord.proposedPhilosophyStatement) ??
    'Perfection is a journey.';

  return {
    workingName,
    profession,
    approvedQualifications: qualifications,
    approvedSpecialization: specialization,
    approvedRegistration: registration,
    approvedYearsOfExperience: yearsOfExperience,
    approvedAssociation: association,
    clinicalFocusAreas,
    portraitSrc,
    philosophyStatement,
    familyLegacy: familyLegacyRecords.filter((member) => member.publiclyPublishable),
    timelineMilestones: journeyMilestones,
  };
}

export function getPublicClinicProfile() {
  const name = resolvePublicFact(clinicGovernanceRecord.name) ?? 'Bellie Dental Clinic';
  const founder = resolvePublicFact(clinicGovernanceRecord.founder);
  const establishedEra = resolvePublicFact(clinicGovernanceRecord.establishedEra);
  const heritageSpan = resolvePublicFact(clinicGovernanceRecord.heritageSpan);
  const address = resolvePublicFact(clinicGovernanceRecord.address);
  const phone = resolvePublicFact(clinicGovernanceRecord.phone);
  const whatsapp = resolvePublicFact(clinicGovernanceRecord.whatsapp);
  const email = resolvePublicFact(clinicGovernanceRecord.email);
  const workingHours = resolvePublicFact(clinicGovernanceRecord.workingHours);
  const mapCoordinates = resolvePublicFact(clinicGovernanceRecord.mapCoordinates);
  const directionsUrl = resolvePublicFact(clinicGovernanceRecord.directionsUrl);

  return {
    name,
    founder,
    establishedEra,
    heritageSpan,
    address,
    phone,
    whatsapp,
    email,
    workingHours,
    mapCoordinates,
    directionsUrl,
    technologies: clinicGovernanceRecord.technologies.value,
    officialLogoSrc: resolvePublicFact(clinicGovernanceRecord.officialLogoAsset),
    clinicPhotos: resolvePublicFact(clinicGovernanceRecord.clinicPhotos) ?? [],
    services: serviceScopeRegistry,
  };
}

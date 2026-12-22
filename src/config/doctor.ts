import type { GovernedFact } from '@/types/governance';

export interface FamilyMemberRecord {
  readonly id: string;
  readonly name: string;
  readonly relation: string;
  readonly generationLabel: string;
  readonly status: GovernedFact<string>['status'];
  readonly publiclyPublishable: boolean;
  readonly summary: string;
  readonly permissionToPublishPortrait: boolean;
  readonly verificationNote: string;
}

export interface TimelineMilestone {
  readonly id: string;
  readonly periodLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly status: GovernedFact<string>['status'];
  readonly assetStatus: 'AWAITING_ARCHIVAL_ASSET' | 'TEXT_ONLY';
  readonly verificationNote: string;
}

export const doctorGovernanceRecord = {
  workingName: {
    value: 'Dr. Vishnu',
    status: 'VERIFIED',
    source: 'Client brief (Section 3)',
    publiclyPublishable: true,
    verificationNote: 'Confirmed working professional name for public display.',
  } satisfies GovernedFact<string>,

  surnameCandidate: {
    value: 'Sridhar',
    status: 'PENDING_VERIFICATION',
    source: 'Client brief / public directory research',
    publiclyPublishable: false,
    verificationNote:
      'Do not publish surname ("Dr. Vishnu Sridhar") on public pages until directly confirmed by Dr. Vishnu.',
  } satisfies GovernedFact<string>,

  profession: {
    value: 'Dental Surgeon',
    status: 'CLIENT_PROVIDED',
    source: 'Client brief (Section 3)',
    publiclyPublishable: true,
    verificationNote: 'Working professional designation; final formal title subject to certificate check.',
  } satisfies GovernedFact<string>,

  qualificationsCandidate: {
    value: ['BDS', 'MDS'] as const,
    status: 'PENDING_VERIFICATION',
    source: 'Client biography & Lybrate (MDS absent on primary Practo listing)',
    publiclyPublishable: false,
    verificationNote:
      'Must obtain copies of BDS and MDS degree certificates before displaying degree letters publicly.',
  } satisfies GovernedFact<readonly string[]>,

  specializationCandidate: {
    value: 'Conservative Dentistry and Endodontics',
    status: 'PENDING_VERIFICATION',
    source: 'Client biography & Lybrate',
    publiclyPublishable: false,
    verificationNote:
      'Specialist title and recognized postgraduate claims must be verified before public release under Indian dental ethics rules.',
  } satisfies GovernedFact<string>,

  registrationCandidate: {
    value: {
      number: '6352',
      council: 'Tamil Nadu State Dental Council',
    },
    status: 'PENDING_VERIFICATION',
    source: 'Public profile listing',
    publiclyPublishable: false,
    verificationNote:
      'Verify registration number 6352 directly against Tamil Nadu State Dental Council records before publishing.',
  } satisfies GovernedFact<{ number: string; council: string }>,

  undergraduateEducationCandidate: {
    value: {
      clientSuppliedInstitution: 'Saveetha Dental College',
      lybrateYear: '2001',
      conflictingPublicListing: 'Aditya Dental College (2002) on Practo',
      affiliatedUniversity: 'The Tamil Nadu Dr. M.G.R. Medical University',
    },
    status: 'CONFLICTING',
    source: 'Client biography vs. Lybrate vs. Practo',
    publiclyPublishable: false,
    verificationNote:
      'Conflicting institution and year records between Practo (Aditya, 2002) and client/Lybrate (Saveetha, 2001). Do not publish institution or year until certificate verification.',
  } satisfies GovernedFact<{
    clientSuppliedInstitution: string;
    lybrateYear: string;
    conflictingPublicListing: string;
    affiliatedUniversity: string;
  }>,

  postgraduateEducationCandidate: {
    value: {
      institution: 'Meenakshi Ammal Dental College',
      lybrateYear: '2004',
      affiliatedUniversity: 'The Tamil Nadu Dr. M.G.R. Medical University',
    },
    status: 'PENDING_VERIFICATION',
    source: 'Client biography & Lybrate',
    publiclyPublishable: false,
    verificationNote:
      'Exact graduation year and university recognition require documentary certificate verification before publishing.',
  } satisfies GovernedFact<{
    institution: string;
    lybrateYear: string;
    affiliatedUniversity: string;
  }>,

  yearsOfExperienceCandidate: {
    value: '24–25 years',
    status: 'PENDING_VERIFICATION',
    source: 'Derived from unverified 2001/2002 graduation dates',
    publiclyPublishable: false,
    verificationNote: 'Do not publish experience year count until graduation date is verified.',
  } satisfies GovernedFact<string>,

  professionalAssociationCandidate: {
    value: 'Indian Dental Association',
    status: 'PENDING_VERIFICATION',
    source: 'Public profile listing',
    publiclyPublishable: false,
    verificationNote: 'Verify current active membership before displaying as a credential.',
  } satisfies GovernedFact<string>,

  conferenceRecognitionCandidate: {
    value: '18th FODI and 11th Indian Endodontic Society National Conference (2003)',
    status: 'PENDING_VERIFICATION',
    source: 'Public directory research',
    publiclyPublishable: false,
    verificationNote: 'Verify certificate/participation record before publishing.',
  } satisfies GovernedFact<string>,

  clinicalFocusAreas: {
    value: [
      'Root canal treatment',
      'Endodontics',
      'Conservative dentistry',
      'Restorative dentistry',
      'Dental implants',
      'Digital dentistry',
      'Guided implant surgery',
      'Tooth preservation',
      'Precision treatment planning',
    ] as const,
    status: 'CLIENT_PROVIDED',
    source: 'Client brief (Section 3)',
    publiclyPublishable: true,
    verificationNote:
      'Published as areas of clinical focus and patient education, subject to final confirmation of clinic service scope.',
  } satisfies GovernedFact<readonly string[]>,

  priorPracticeRegion: {
    value: 'Chennai (Consultant endodontic practice prior to Coimbatore)',
    status: 'CLIENT_PROVIDED',
    source: 'Client biography (Section 11)',
    publiclyPublishable: true,
    verificationNote: 'Exact clinic names and practice years remain pending from Dr. Vishnu.',
  } satisfies GovernedFact<string>,

  portraitAsset: {
    value: null,
    status: 'NOT_PROVIDED',
    source: 'Awaiting high-resolution authentic portrait from Dr. Vishnu',
    publiclyPublishable: false,
    verificationNote:
      'Never substitute stock portraits or AI-generated faces as Dr. Vishnu. Render an editorial photographic plate placeholder until supplied.',
  } satisfies GovernedFact<string | null>,

  socialLinks: {
    value: [] as readonly { label: string; href: string }[],
    status: 'NOT_PROVIDED',
    source: 'Awaiting approved professional social URLs',
    publiclyPublishable: false,
    verificationNote: 'Do not publish unconfirmed social profiles.',
  } satisfies GovernedFact<readonly { label: string; href: string }[]>,

  proposedPhilosophyStatement: {
    value: 'Perfection is a journey.',
    status: 'CLIENT_PROVIDED',
    source: 'Proposed brand articulation inspired by client biography (Section 5 & 9)',
    publiclyPublishable: true,
    verificationNote:
      'Present as the practice philosophy theme; obtain explicit sign-off before attributing as a direct personal quotation.',
  } satisfies GovernedFact<string>,
} as const;

export const familyLegacyRecords: readonly FamilyMemberRecord[] = [
  {
    id: 'dr-k-n-sengottaiyan',
    name: 'Dr. K. N. Sengottaiyan',
    relation: 'Grandfather',
    generationLabel: 'First Generation',
    status: 'CLIENT_PROVIDED',
    publiclyPublishable: true,
    summary:
      'A respected physician whose dedication to medical responsibility and community service shaped the family ethos carried across generations.',
    permissionToPublishPortrait: false,
    verificationNote:
      'Name and relationship supplied by client. Do not assign unverified specialties, dates, or institutional titles; portrait permission pending.',
  },
  {
    id: 'dr-k-s-sridhar',
    name: 'Dr. K. S. Sridhar',
    relation: 'Father',
    generationLabel: 'Second Generation',
    status: 'CLIENT_PROVIDED',
    publiclyPublishable: true,
    summary:
      'Exemplified clinical discipline and steady human compassion, instilling in Dr. Vishnu an enduring respect for ethical practice and attentive listening.',
    permissionToPublishPortrait: false,
    verificationNote:
      'Name and relationship supplied by client. Do not assign unverified specialties, dates, or institutional titles; portrait permission pending.',
  },
  {
    id: 'dr-vishnu',
    name: 'Dr. Vishnu',
    relation: 'Dental Surgeon',
    generationLabel: 'Third Generation',
    status: 'VERIFIED',
    publiclyPublishable: true,
    summary:
      'Carries forward generational medical values alongside contemporary digital workflows at Bellie Dental Clinic in Coimbatore.',
    permissionToPublishPortrait: false,
    verificationNote: 'Working professional identity confirmed; authentic portrait pending.',
  },
] as const;

export const journeyMilestones: readonly TimelineMilestone[] = [
  {
    id: 'bellie-foundation',
    periodLabel: 'Late 1960s',
    title: 'Foundation of Bellie Dental Clinic',
    summary:
      'Dr. Capt. R. Bellie establishes Bellie Dental Clinic in Coimbatore, laying a clinical foundation of continuity and patient trust spanning over five decades.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'AWAITING_ARCHIVAL_ASSET',
    verificationNote: 'Exact founding year and archival photos pending clinic confirmation.',
  },
  {
    id: 'family-medical-values',
    periodLabel: 'Formative Years',
    title: 'Growing Up in a Family of Physicians',
    summary:
      'As the grandson of Dr. K. N. Sengottaiyan and son of Dr. K. S. Sridhar, Dr. Vishnu absorbs a lifelong respect for medical ethics, humility, and steady patient care.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'AWAITING_ARCHIVAL_ASSET',
    verificationNote: 'Family biographies and archival portraits pending formal consent.',
  },
  {
    id: 'undergraduate-training',
    periodLabel: 'Undergraduate Education',
    title: 'Foundations in Dental Surgery',
    summary:
      'Completes undergraduate dental education, building clinical discipline in restorative anatomy and preventive oral health.',
    status: 'CONFLICTING',
    assetStatus: 'TEXT_ONLY',
    verificationNote:
      'Exact college name (Saveetha vs. Aditya) and graduation year withheld publicly until certificate review.',
  },
  {
    id: 'postgraduate-focus',
    periodLabel: 'Postgraduate Training',
    title: 'Focus on Conservative Care & Endodontics',
    summary:
      'Pursues advanced postgraduate study centered on tooth preservation, root canal therapy, and conservative restorative principles.',
    status: 'PENDING_VERIFICATION',
    assetStatus: 'TEXT_ONLY',
    verificationNote:
      'Degree title, institution, and completion year held pending official certificate verification.',
  },
  {
    id: 'chennai-consultancy',
    periodLabel: 'Chennai Practice Years',
    title: 'Consultant Clinical Experience',
    summary:
      'Practices in Chennai as a visiting endodontic consultant across dental practices, handling complex tooth-preservation cases and honing clinical judgment.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'TEXT_ONLY',
    verificationNote: 'Clinic list and exact duration pending client confirmation.',
  },
  {
    id: 'coimbatore-transition',
    periodLabel: 'Coimbatore Chapter',
    title: 'Continuing the Heritage at Bellie Dental Clinic',
    summary:
      'Transitions to Bellie Dental Clinic in R.S. Puram, Coimbatore, honoring the clinic’s longstanding principles while expanding clinical capabilities.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'AWAITING_ARCHIVAL_ASSET',
    verificationNote: 'Exact transition year pending confirmation.',
  },
  {
    id: 'digital-dentistry-era',
    periodLabel: 'Digital Integration',
    title: 'Integrating Modern Diagnostic & Guided Workflows',
    summary:
      'Incorporates Cone Beam Computed Tomography (CBCT), intraoral scanning, and digitally guided planning to support clarity, accuracy, and patient communication.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'AWAITING_ARCHIVAL_ASSET',
    verificationNote: 'Equipment make/model and installation dates pending clinic input.',
  },
  {
    id: 'continuous-improvement',
    periodLabel: 'Ongoing',
    title: 'Continuous Learning & Patient-Centered Care',
    summary:
      'Continues refining clinical workflows, sterilization discipline, and plain-language patient education with a commitment to steady improvement.',
    status: 'CLIENT_PROVIDED',
    assetStatus: 'TEXT_ONLY',
    verificationNote: 'Ongoing practice mission.',
  },
] as const;

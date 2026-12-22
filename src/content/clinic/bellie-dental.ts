export interface ClinicFacilityZone {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY';
  readonly photoRequirement: string;
}

export const bellieDentalHistory = {
  clinicName: 'Bellie Dental Clinic',
  founder: 'Dr. Capt. R. Bellie',
  establishedEra: 'Late 1960s',
  locationSummary: '28, Cowley Brown Road, R.S. Puram, Near Kumaran Hospital, Coimbatore, Tamil Nadu',
  overviewParagraphs: [
    'Established in the late 1960s by Dr. Capt. R. Bellie, Bellie Dental Clinic has served families in R.S. Puram and across Coimbatore for more than five decades.',
    'That continuity gives patients something rare in contemporary healthcare: an established clinical home built on steady ethics rather than fleeting commercial trends.',
    'Continuing that legacy, Dr. Vishnu integrates modern diagnostic clarity—including selective 3D CBCT imaging, intraoral optical scanning, and digitally guided planning—while keeping clear patient explanation and conservative tooth preservation at the heart of the practice.',
  ],
  facilityZones: [
    {
      id: 'reception-consultation',
      title: 'Reception & Consultation Lounge',
      subtitle: 'Unhurried Welcome & Treatment Discussions',
      description:
        'A calm front-of-house environment designed with older visitors and accompanying family members in mind, making check-in, questions, and post-visit instructions straightforward.',
      highlights: [
        'Accessible ground-level / reception orientation details awaiting clinic photography',
        'Visual consultation review space for discussing scans and radiographs calmly',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Actual photograph of clinic reception and consultation desk required.',
    },
    {
      id: 'treatment-rooms',
      title: 'Clinical Operatory Suites',
      subtitle: 'Precision Endodontic & Restorative Care',
      description:
        'Dedicated clinical rooms configured for focused lighting, patient comfort, ergonomic access, and structured infection-control barriers between visits.',
      highlights: [
        'Focus on endodontics, conservative restorations, and prosthetic care',
        'Measured appointment pacing with clear communication throughout procedures',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Actual operatory photographs required; never use AI-generated interiors.',
    },
    {
      id: 'digital-imaging',
      title: 'Digital Imaging & Scanning Area',
      subtitle: 'Selective CBCT & Intraoral Optical Capture',
      description:
        'Equipped for intraoral digital scanning and Cone Beam Computed Tomography (CBCT) when three-dimensional anatomy supports safe treatment planning.',
      highlights: [
        'Three-dimensional evaluation reserved for specific clinical indications',
        'Optical scanning replaces putty impression trays in appropriate cases',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Actual photos and equipment model names pending clinic confirmation.',
    },
    {
      id: 'sterilization',
      title: 'Instrument Sterilization Bay',
      subtitle: 'Structured Reprocessing & Hygiene Discipline',
      description:
        'Instrument workflows follow clear separation between contaminated and sterilized trays—covering debris cleaning, individual pouching, and steam autoclave cycles.',
      highlights: [
        'Strict single-use disposal for eligible consumables',
        'Transparent adherence to clinical hygiene protocols without absolute risk claims',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Actual sterilization bay photo and autoclave specs pending clinic confirmation.',
    },
    {
      id: 'clinical-team',
      title: 'Clinical Team & Atmosphere',
      subtitle: 'Coordinated, Respectful Patient Support',
      description:
        'From chairside assistance to appointment coordination and follow-up check-ins, the clinical team supports patients with patience and clarity in both English and Tamil.',
      highlights: [
        'Bilingual patient communication support (English & Tamil)',
        'Team portraits published only with explicit staff consent',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Team photography and names pending written consent.',
    },
  ] satisfies readonly ClinicFacilityZone[],
} as const;

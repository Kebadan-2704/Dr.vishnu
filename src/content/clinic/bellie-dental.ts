export interface ClinicFacilityZone {
  readonly id: string;
  readonly title: string;
  readonly tamilTitle: string;
  readonly subtitle: string;
  readonly tamilSubtitle: string;
  readonly description: string;
  readonly tamilDescription: string;
  readonly highlights: readonly string[];
  readonly tamilHighlights: readonly string[];
  readonly assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY';
  readonly photoRequirement: string;
  readonly tamilPhotoRequirement: string;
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
      tamilTitle: 'வரவேற்பு & ஆலோசனை அறை',
      subtitle: 'Unhurried Welcome & Treatment Discussions',
      tamilSubtitle: 'அமைதியான வரவேற்பு மற்றும் சிகிச்சை விளக்கங்கள்',
      description:
        'A calm front-of-house environment designed with older visitors and accompanying family members in mind, making check-in, questions, and post-visit instructions straightforward.',
      tamilDescription:
        'மூத்த குடிமக்கள் மற்றும் குடும்பத்தினருக்கு வசதியாக அமைதியான சூழலுடன், எளிமையான வரவேற்பு மற்றும் ஆலோசனைக்காக வடிவமைக்கப்பட்ட பகுதி.',
      highlights: [
        'Accessible ground-level reception orientation with seating for accompanying family members',
        'Visual consultation review space for discussing scans and radiographs calmly',
      ],
      tamilHighlights: [
        'உடனிருக்கும் குடும்பத்தினருக்கும் வசதியான அமைதியான வரவேற்புச் சூழல்',
        'எக்ஸ்-ரே மற்றும் ஸ்கேன் விவரங்களை அமைதியாகக் கலந்துரையாடும் இடம்',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Authentic reception and consultation lounge photography curated directly with the clinic.',
      tamilPhotoRequirement: 'கிளினிக் வரவேற்பு மற்றும் ஆலோசனை அறையின் உண்மையான புகைப்படம் தயாரிப்பில் உள்ளது.',
    },
    {
      id: 'treatment-rooms',
      title: 'Clinical Operatory Suites',
      tamilTitle: 'மருத்துவ சிகிச்சை அறைகள்',
      subtitle: 'Precision Endodontic & Restorative Care',
      tamilSubtitle: 'துல்லியமான வேர் சிகிச்சை மற்றும் சீரமைப்பு',
      description:
        'Dedicated clinical rooms configured for focused lighting, patient comfort, ergonomic access, and structured infection-control barriers between visits.',
      tamilDescription:
        'கவனமான ஒளி அமைப்பு, நோயாளர் வசதி மற்றும் ஒவ்வொரு சந்திப்பிற்கும் இடையேயான சுகாதாரப் பாதுகாப்புடன் அமைக்கப்பட்ட சிகிச்சை அறைகள்.',
      highlights: [
        'Focus on endodontics, conservative restorations, and prosthetic care',
        'Measured appointment pacing with clear communication throughout procedures',
      ],
      tamilHighlights: [
        'வேர் சிகிச்சை, பல் பாதுகாப்பு மற்றும் சீரமைப்பு முறைகளுக்கான தனித்துவ கவனம்',
        'சிகிச்சையின் ஒவ்வொரு கட்டத்திலும் தெளிவான விளக்கம் மற்றும் அமைதியான செயல்முறை',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Verified interior documentation of clinical suites curated directly with Bellie Dental Clinic.',
      tamilPhotoRequirement: 'சிகிச்சை அறைகளின் நேரடிப் புகைப்படங்கள் கிளினிக் ஒப்புதலுடன் வெளியிடப்படும்.',
    },
    {
      id: 'digital-imaging',
      title: 'Digital Imaging & Scanning Area',
      tamilTitle: 'டிஜிட்டல் பரிசோதனை & ஸ்கேனிங் பகுதி',
      subtitle: 'Selective CBCT & Intraoral Optical Capture',
      tamilSubtitle: 'தேவைக்கேற்ற CBCT மற்றும் 3D பல் ஸ்கேனர்',
      description:
        'Equipped for intraoral digital scanning and Cone Beam Computed Tomography (CBCT) when three-dimensional anatomy supports safe treatment planning.',
      tamilDescription:
        'முப்பரிமாணப் புரிதல் தேவைப்படும்போது CBCT ஸ்கேன் மற்றும் அச்சு மாவு இல்லாத டிஜிட்டல் பல் ஸ்கேனிங் வசதி.',
      highlights: [
        'Three-dimensional evaluation reserved for specific clinical indications',
        'Optical scanning replaces putty impression trays in appropriate cases',
      ],
      tamilHighlights: [
        'மருத்துவத் தேவை உள்ளவர்களுக்கு மட்டுமே முப்பரிமாண CBCT பரிசோதனை',
        'தேவையான இடங்களில் அச்சு மாவு இல்லாத டிஜிட்டல் பல் அளவு எடுத்தல்',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Verified digital imaging and scanning suite documentation curated with clinic administration.',
      tamilPhotoRequirement: 'டிஜிட்டல் ஸ்கேனிங் கருவிகளின் நேரடிப் புகைப்படம் கிளினிக் ஒப்புதலுக்குப் பிறகு வெளியிடப்படும்.',
    },
    {
      id: 'sterilization',
      title: 'Instrument Sterilization Bay',
      tamilTitle: 'கருவி கிருமி நீக்கப் பிரிவு',
      subtitle: 'Structured Reprocessing & Hygiene Discipline',
      tamilSubtitle: 'ஒழுங்குபடுத்தப்பட்ட சுத்திகரிப்பு மற்றும் சுகாதார நெறிமுறைகள்',
      description:
        'Instrument workflows follow clear separation between contaminated and sterilized trays—covering debris cleaning, individual pouching, and steam autoclave cycles.',
      tamilDescription:
        'பயன்படுத்தப்பட்ட கருவிகளைத் தனித்தனியாகப் பிரித்து, சுத்தம் செய்து, தனிப் பைகளில் சீல் இட்டு ஆட்டோகிளேவ் முறையில் கிருமி நீக்கம் செய்யும் பகுதி.',
      highlights: [
        'Strict single-use disposal for eligible consumables',
        'Transparent adherence to clinical hygiene protocols across every procedure',
      ],
      tamilHighlights: [
        'ஒருமுறை மட்டும் பயன்படுத்தும் பொருட்களைத் தவறாமல் அகற்றும் நடைமுறை',
        'அனைத்து சிகிச்சைகளிலும் தொடர்ந்து கடைப்பிடிக்கப்படும் மருத்துவ சுகாதார ஒழுங்கு',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Verified sterilization reprocessing suite photography prepared with clinic oversight.',
      tamilPhotoRequirement: 'கிருமி நீக்கப் பிரிவின் நேரடிப் புகைப்படம் கிளினிக் ஒப்புதலுடன் வெளியிடப்படும்.',
    },
    {
      id: 'clinical-team',
      title: 'Clinical Team & Atmosphere',
      tamilTitle: 'மருத்துவக் குழு & பராமரிப்புச் சூழல்',
      subtitle: 'Coordinated, Respectful Patient Support',
      tamilSubtitle: 'ஒருங்கிணைந்த மற்றும் கனிவான நோயாளர் ஆதரவு',
      description:
        'From chairside assistance to appointment coordination and follow-up check-ins, the clinical team supports patients with patience and clarity in both English and Tamil.',
      tamilDescription:
        'சிகிச்சை உதவி முதல் நேர ஒருங்கிணைப்பு மற்றும் மறுஆய்வு வரை தமிழ் மற்றும் ஆங்கிலத்தில் பொறுமையாக வழிகாட்டும் மருத்துவக் குழு.',
      highlights: [
        'Bilingual patient communication support (English & Tamil)',
        'Personal team introductions prepared alongside signed staff consent',
      ],
      tamilHighlights: [
        'தமிழ் மற்றும் ஆங்கிலத்தில் தெளிவான நோயாளர் உரையாடல்',
        'பணியாளர்களின் ஒப்புதலுடன் அறிமுகப் புகைப்படங்கள் வெளியிடப்படும்',
      ],
      assetStatus: 'AWAITING_CLINIC_PHOTOGRAPHY',
      photoRequirement: 'Clinical team portrait documentation prepared with written staff consent.',
      tamilPhotoRequirement: 'மருத்துவக் குழுவினரின் ஒப்புதலுடன் குழுப் புகைப்படம் வெளியிடப்படும்.',
    },
  ] satisfies readonly ClinicFacilityZone[],
} as const;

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
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageFocusClass?: string;
  readonly aspectOrientation: 'portrait' | 'landscape';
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
      title: 'Reception & Welcome Desk',
      tamilTitle: 'வரவேற்பு & ஆலோசனைப் பகுதி',
      subtitle: 'Unhurried Welcome & Appointment Support',
      tamilSubtitle: 'அமைதியான வரவேற்பு மற்றும் நேர ஒருங்கிணைப்பு',
      description:
        'A calm, welcoming front desk in R.S. Puram designed with elderly visitors and families in mind, making check-in, treatment queries, and follow-up visits straightforward in English and Tamil.',
      tamilDescription:
        'மூத்த குடிமக்கள் மற்றும் குடும்பத்தினருக்கு வசதியாக தமிழ் மற்றும் ஆங்கிலத்தில் அமைதியான வரவேற்பு மற்றும் ஆலோசனை வழிகாட்டுதல்.',
      highlights: [
        'Warm front-desk guidance for patients and accompanying family members',
        'Clear consultation preparation and follow-up coordination',
      ],
      tamilHighlights: [
        'நோயாளிகள் மற்றும் குடும்பத்தினருக்கான அன்பான வரவேற்பு வழிகாட்டுதல்',
        'தெளிவான ஆலோசனை மற்றும் மறுஆய்வு நேர ஒருங்கிணைப்பு',
      ],
      imageSrc: '/images/clinic/bellie-reception.webp',
      imageAlt: 'Bellie Dental Clinic reception desk and welcoming clinical support staff in Coimbatore',
      imageFocusClass: 'object-top',
      aspectOrientation: 'portrait',
    },
    {
      id: 'treatment-rooms',
      title: 'Clinical Operatory Suites',
      tamilTitle: 'மருத்துவ சிகிச்சை அறைகள்',
      subtitle: 'Loupe-Assisted Endodontic & Restorative Care',
      tamilSubtitle: 'துல்லியமான வேர் சிகிச்சை மற்றும் சீரமைப்பு',
      description:
        'Private wood-trimmed operatory rooms configured for focused surgical illumination, magnification loupes, calm ergonomic positioning, and unhurried clinical precision.',
      tamilDescription:
        'கவனமான ஒளி அமைப்பு, உருப்பெருக்கி லூப்கள் மற்றும் நோயாளர் வசதியுடன் அமைக்கப்பட்ட தனிப்பட்ட சிகிச்சை அறைகள்.',
      highlights: [
        'Focused illumination & magnification loupes for detailed endodontics',
        'Calm, acoustic-friendly environment designed for comfort',
      ],
      tamilHighlights: [
        'துல்லியமான வேர் சிகிச்சைக்கான உருப்பெருக்கி மற்றும் ஒளி வசதி',
        'நோயாளர் வசதிக்கு ஏற்ற அமைதியான சிகிச்சைச் சூழல்',
      ],
      imageSrc: '/images/clinic/operatory-consultation.webp',
      imageAlt: 'Clean dental operatory suite during patient care at Bellie Dental Clinic, R.S. Puram',
      imageFocusClass: 'object-center',
      aspectOrientation: 'landscape',
    },
    {
      id: 'digital-imaging',
      title: 'Collaborative Four-Handed Dentistry',
      tamilTitle: 'ஒருங்கிணைந்த மருத்துவப் பராமரிப்பு',
      subtitle: 'Team Precision & Selective Digital Diagnostics',
      tamilSubtitle: 'குழு ஒருங்கிணைப்பு மற்றும் நவீனப் பரிசோதனை',
      description:
        'Coordinated four-handed chairside care paired selectively with CBCT imaging and optical intraoral scanning whenever three-dimensional anatomy supports safe planning.',
      tamilDescription:
        'தேவைக்கேற்ப 3D CBCT ஸ்கேன் மற்றும் டிஜிட்டல் திட்டமிடலுடன் இணைந்த ஒருங்கிணைந்த சிகிச்சை.',
      highlights: [
        'CBCT and digital planning ordered strictly by clinical necessity',
        'Coordinated chairside support reducing appointment fatigue',
      ],
      tamilHighlights: [
        'மருத்துவத் தேவை உள்ளவர்களுக்கு மட்டுமே 3D பரிசோதனை',
        'நோயாளர்களின் சோர்வைக் குறைக்கும் விரைவான மற்றும் கனிவான சிகிச்சை',
      ],
      imageSrc: '/images/clinic/operatory-teamwork.webp',
      imageAlt: 'Dr. Vishnu working with dental assistant using magnification loupes at Bellie Dental Clinic',
      imageFocusClass: 'object-top',
      aspectOrientation: 'portrait',
    },
    {
      id: 'sterilization',
      title: 'Instrument Hygiene & Reprocessing',
      tamilTitle: 'கருவி சுகாதாரம் & கிருமி நீக்க ஒழுங்கு',
      subtitle: 'Prepared Steel Trays & Sterile Barrier Protocols',
      tamilSubtitle: 'ஒழுங்குபடுத்தப்பட்ட சுத்திகரிப்பு மற்றும் பாதுகாப்பு நெறிமுறைகள்',
      description:
        'Clean stainless-steel instrument setups, disposable single-use covers on light handles, protective shielding, and disciplined clinical hygiene between every patient visit.',
      tamilDescription:
        'சுத்தமான எஃகு மருத்துவக் கருவிகள், ஒருமுறை மட்டுமே பயன்படுத்தும் பாதுகாப்பு உறைகள் மற்றும் கடுமையான கிருமி நீக்க நடைமுறைகள்.',
      highlights: [
        'Wrapped handles, sterile trays, and single-use barrier precautions',
        'Strict separation between used and autoclaved clinical kits',
      ],
      tamilHighlights: [
        'ஒவ்வொரு நோயாளருக்கும் தனித்தனி கிருமி நீக்கம் செய்யப்பட்ட கருவிகள்',
        'சிகிச்சை விளக்குகள் மற்றும் கைப்பிடிகளில் பாதுகாப்பு உறைகள்',
      ],
      imageSrc: '/images/doctor/dr-vishnu-loupes.webp',
      imageAlt: 'Dr. Vishnu preparing sterile clinical instruments at Bellie Dental Clinic, Coimbatore',
      imageFocusClass: 'object-top',
      aspectOrientation: 'portrait',
    },
    {
      id: 'clinical-team',
      title: 'Attentive Restorative Care',
      tamilTitle: 'கவனமான பல் சீரமைப்புச் சிகிச்சை',
      subtitle: 'Calm Support in English & Tamil',
      tamilSubtitle: 'தமிழ் மற்றும் ஆங்கிலத்தில் பொறுமையான விளக்கம்',
      description:
        'From preventive conservative fillings and crowns to patient-friendly explanations during curing and finishing steps, the team keeps patients comfortable at every step.',
      tamilDescription:
        'பல் நிரப்புதல் முதல் கிரீடம் பொருத்துதல் வரை நோயாளருக்கு அச்சமின்றிப் பொறுமையாக விளக்கும் மருத்துவக் குழு.',
      highlights: [
        'Patient communication comfortably in English or Tamil',
        'Unhurried pacing tailored to anxious and senior visitors',
      ],
      tamilHighlights: [
        'தமிழ் மற்றும் ஆங்கிலத்தில் தெளிவான விளக்கம்',
        'மூத்த குடிமக்களுக்கு ஏற்ற அமைதியான சிகிச்சை நேரம்',
      ],
      imageSrc: '/images/clinic/clinical-care-suite.webp',
      imageAlt: 'Clinician and dental assistant performing UV-shielded restorative care at Bellie Dental Clinic',
      imageFocusClass: 'object-top',
      aspectOrientation: 'landscape',
    },
  ] satisfies readonly ClinicFacilityZone[],
} as const;

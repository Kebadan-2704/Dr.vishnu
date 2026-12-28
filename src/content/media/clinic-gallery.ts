export interface ClinicPhotoPlate {
  readonly index: number;
  readonly code: string;
  readonly id: string;
  readonly category: 'doctor' | 'clinical-team' | 'clinic-space';
  readonly src: string;
  readonly orientation: 'portrait' | 'landscape';
  readonly objectPosition?: string;
  readonly title: { readonly en: string; readonly ta: string };
  readonly caption: { readonly en: string; readonly ta: string };
  readonly alt: string;
}

export const ALL_CLINIC_PLATES: readonly ClinicPhotoPlate[] = [
  {
    index: 1,
    code: 'N° 01',
    id: 'dr-vishnu-portrait',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-portrait.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Dr. Vishnu — Dental Surgeon',
      ta: 'மருத்துவர் விஷ்ணு — பல் அறுவை சிகிச்சை நிபுணர்',
    },
    caption: {
      en: 'Consultation with educational dental model at Bellie Dental Clinic, R.S. Puram, Coimbatore.',
      ta: 'கோவை ஆர்.எஸ். புரம் பெல்லி டென்டல் கிளினிக்கில் நோயாளர்களுக்கு எளிமையாக விளக்கும் தருணம்.',
    },
    alt: 'Dr. Vishnu holding an educational dental model at Bellie Dental Clinic, R.S. Puram, Coimbatore',
  },
  {
    index: 2,
    code: 'N° 02',
    id: 'dr-vishnu-loupes',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-loupes.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Loupe Magnification & Sterile Instrument Prep',
      ta: 'லூப் உருப்பெருக்கி & கிருமி நீக்கம் செய்த கருவிகள்',
    },
    caption: {
      en: 'Preparing sanitized stainless-steel trays with precision optical loupes.',
      ta: 'சுத்திகரிக்கப்பட்ட எஃகு கருவித் தட்டுகளுடன் துல்லிய லூப் உருப்பெருக்கி ஏற்பாடு.',
    },
    alt: 'Dr. Vishnu wearing magnifying loupes over a prepared stainless-steel instrument tray',
  },
  {
    index: 3,
    code: 'N° 03',
    id: 'dr-vishnu-endodontics',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-endodontics.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Coaxial Illumination Root Canal Care',
      ta: 'சீரான ஒளியுடன் வேர் சிகிச்சைப் பராமரிப்பு',
    },
    caption: {
      en: 'Direct coaxial headlamp illumination supporting careful endodontic cleaning.',
      ta: 'பல்லின் உட்புற வேர் குழாய்களைத் தெளிவாகப் பார்க்க உதவும் நேரடி ஒளி அமைப்பு.',
    },
    alt: 'Dr. Vishnu performing focused root canal treatment with headlamp illumination',
  },
  {
    index: 4,
    code: 'N° 04',
    id: 'dr-vishnu-restorative',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-restorative.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Protected Adhesive Tooth Preservation',
      ta: 'பாதுகாப்புக் கவசத்துடன் பல் சீரமைப்பு',
    },
    caption: {
      en: 'Light-cured adhesive bonding preserving natural enamel and dentin structure.',
      ta: 'இயற்கைப் பல் எனாமல் மற்றும் டென்டினைக் காக்கும் ஒளி-உறுதிப்படுத்தும் சீரமைப்பு.',
    },
    alt: 'Dr. Vishnu performing shielded light-cured adhesive dental restoration',
  },
  {
    index: 5,
    code: 'N° 05',
    id: 'dr-vishnu-focused',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-focused.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Calm Magnified Diagnostic Review',
      ta: 'நுண்ணிய உருப்பெருக்கப் பரிசோதனை',
    },
    caption: {
      en: 'Focused optical magnification in the quiet wood-finished operatory.',
      ta: 'அமைதியான சிகிச்சை அறையில் உருப்பெருக்கி மூலம் கவனமான பல் பரிசோதனை.',
    },
    alt: 'Dr. Vishnu seated calmly wearing surgical magnification loupes inside Bellie Dental Clinic',
  },
  {
    index: 6,
    code: 'N° 06',
    id: 'dr-vishnu-examination',
    category: 'doctor',
    src: '/images/doctor/dr-vishnu-examination.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Gentle Chairside Clinical Inspection',
      ta: 'கனிவான நேரடிப் பல் பரிசோதனை',
    },
    caption: {
      en: 'Evaluating dental contours calmly with coaxial field lighting.',
      ta: 'சீரான ஒளியில் நோயாளருக்கு வலியின்றிப் பல் நிலையை ஆராயும் முறை.',
    },
    alt: 'Dr. Vishnu gently inspecting a tooth using illuminated chairside instruments',
  },
  {
    index: 7,
    code: 'N° 07',
    id: 'bellie-reception',
    category: 'clinic-space',
    src: '/images/clinic/bellie-reception.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Welcoming Reception & Patient Desk',
      ta: 'அன்பான வரவேற்பறை & நேர ஒருங்கிணைப்பு',
    },
    caption: {
      en: 'Warm front-desk greeting and bilingual scheduling guidance for R.S. Puram families.',
      ta: 'குடும்பத்தினருக்கும் மூத்த குடிமக்களுக்கும் தமிழ் & ஆங்கிலத்தில் அன்பான வரவேற்பு.',
    },
    alt: 'Smiling front desk team at Bellie Dental Clinic reception in R.S. Puram, Coimbatore',
  },
  {
    index: 8,
    code: 'N° 08',
    id: 'operatory-teamwork',
    category: 'clinical-team',
    src: '/images/clinic/operatory-teamwork.webp',
    orientation: 'portrait',
    objectPosition: 'object-top',
    title: {
      en: 'Four-Handed Chairside Precision',
      ta: 'நான்கு கை ஒருங்கிணைப்புச் சிகிச்சை',
    },
    caption: {
      en: 'Dr. Vishnu and clinical assistant synchronized for smooth, low-fatigue care.',
      ta: 'நோயாளர்களின் சோர்வைக் குறைக்கும் மருத்துவர் மற்றும் உதவியாளரின் ஒருங்கிணைந்த பணி.',
    },
    alt: 'Dr. Vishnu and chairside assistant collaborating cleanly during treatment',
  },
  {
    index: 9,
    code: 'N° 09',
    id: 'operatory-consultation',
    category: 'clinic-space',
    src: '/images/clinic/operatory-consultation.webp',
    orientation: 'landscape',
    objectPosition: 'object-center',
    title: {
      en: 'Fluted Timber Private Operatory Suite',
      ta: 'அமைதியான தனிப்பட்ட சிகிச்சை அறை',
    },
    caption: {
      en: 'Warm acoustic wood slats and calm natural warmth easing patient anxiety.',
      ta: 'பதற்றமில்லாமல் சிகிச்சை பெற உதவும் இதமான மர வேலைப்பாடு கொண்ட அறை.',
    },
    alt: 'Warm fluted wood operatory suite during patient care at Bellie Dental Clinic',
  },
  {
    index: 10,
    code: 'N° 10',
    id: 'clinical-care-suite',
    category: 'clinical-team',
    src: '/images/clinic/clinical-care-suite.webp',
    orientation: 'landscape',
    objectPosition: 'object-top',
    title: {
      en: 'Coordinated Light-Curing Restoration Team',
      ta: 'ஒருங்கிணைந்த பல் சீரமைப்புக் குழு',
    },
    caption: {
      en: 'Team-based restorative bonding with protective eyewear and gentle care.',
      ta: 'பாதுகாப்புக் கவசத்துடன் கூட்டு ஒத்துழைப்பில் நடைபெறும் சீரமைப்புச் சிகிச்சை.',
    },
    alt: 'Clinician and assistant working together on light-cured dental restoration',
  },
] as const;

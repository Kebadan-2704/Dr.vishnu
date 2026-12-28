import type { GovernedFact } from '@/types/governance';

function readEnv(key: string): string | null {
  const value = process.env[key]?.trim();
  return value && value.length > 0 ? value : null;
}

const phoneValue = readEnv('NEXT_PUBLIC_CLINIC_PHONE');
const whatsappValue = readEnv('NEXT_PUBLIC_CLINIC_WHATSAPP');
const emailValue = readEnv('NEXT_PUBLIC_CLINIC_EMAIL');
const hoursValue = readEnv('NEXT_PUBLIC_CLINIC_HOURS');
const latValue = readEnv('NEXT_PUBLIC_CLINIC_LAT');
const lngValue = readEnv('NEXT_PUBLIC_CLINIC_LNG');
const mapsUrlValue = readEnv('NEXT_PUBLIC_CLINIC_MAPS_URL');

export interface ConfirmedServiceScope {
  readonly slug: string;
  readonly title: string;
  readonly clinicalArea: string;
  readonly serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF' | 'CONFIRMED';
  readonly verifiedNote: string;
}

export const clinicGovernanceRecord = {
  name: {
    value: 'Bellie Dental Clinic',
    status: 'VERIFIED',
    source: 'Client brief (Section 4)',
    publiclyPublishable: true,
    verificationNote: 'Official clinic name.',
  } satisfies GovernedFact<string>,

  founder: {
    value: 'Dr. Capt. R. Bellie',
    status: 'CLIENT_PROVIDED',
    source: 'Clinic published history & brief (Section 4)',
    publiclyPublishable: true,
    verificationNote: 'Additional biographical details pending client confirmation.',
  } satisfies GovernedFact<string>,

  establishedEra: {
    value: 'Late 1960s',
    status: 'CLIENT_PROVIDED',
    source: 'Client brief & public listing (Section 4)',
    publiclyPublishable: true,
    verificationNote: 'Exact founding year awaiting clinic archival confirmation.',
  } satisfies GovernedFact<string>,

  heritageSpan: {
    value: 'More than five decades',
    status: 'CLIENT_PROVIDED',
    source: 'Client brief (Section 4)',
    publiclyPublishable: true,
    verificationNote: 'Based on late 1960s establishment.',
  } satisfies GovernedFact<string>,

  address: {
    value: {
      line1: '28, Cowley Brown Road',
      area: 'R.S. Puram',
      landmark: 'Near Kumaran Hospital',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India',
      formatted:
        '28, Cowley Brown Road, R.S. Puram, Near Kumaran Hospital, Coimbatore, Tamil Nadu, India',
    },
    status: 'CLIENT_PROVIDED',
    source: 'Publicly listed address & client brief (Section 4)',
    publiclyPublishable: true,
    verificationNote: 'Postal pin code and verified Google Business pin pending final check.',
  } satisfies GovernedFact<{
    line1: string;
    area: string;
    landmark: string;
    city: string;
    state: string;
    country: string;
    formatted: string;
  }>,

  phone: {
    value: phoneValue,
    status: phoneValue ? 'VERIFIED' : 'NOT_PROVIDED',
    source: phoneValue
      ? 'Environment configuration (NEXT_PUBLIC_CLINIC_PHONE)'
      : 'Pending official clinic reception telephone number',
    publiclyPublishable: Boolean(phoneValue),
    verificationNote: 'Never publish placeholder telephone numbers.',
  } satisfies GovernedFact<string | null>,

  whatsapp: {
    value: whatsappValue,
    status: whatsappValue ? 'VERIFIED' : 'NOT_PROVIDED',
    source: whatsappValue
      ? 'Environment configuration (NEXT_PUBLIC_CLINIC_WHATSAPP)'
      : 'Pending approved clinic WhatsApp enquiry number',
    publiclyPublishable: Boolean(whatsappValue),
    verificationNote: 'Enable WhatsApp link only after clinic confirms dedicated number.',
  } satisfies GovernedFact<string | null>,

  email: {
    value: emailValue,
    status: emailValue ? 'VERIFIED' : 'NOT_PROVIDED',
    source: emailValue
      ? 'Environment configuration (NEXT_PUBLIC_CLINIC_EMAIL)'
      : 'Pending official clinic email address',
    publiclyPublishable: Boolean(emailValue),
    verificationNote: 'Do not invent an email address.',
  } satisfies GovernedFact<string | null>,

  workingHours: {
    value: hoursValue,
    status: hoursValue ? 'VERIFIED' : 'PENDING_VERIFICATION',
    source: hoursValue
      ? 'Environment configuration (NEXT_PUBLIC_CLINIC_HOURS)'
      : 'Public listing notes Mon–Sat 10 AM–2 PM & 5 PM–8 PM; awaiting direct clinic confirmation',
    publiclyPublishable: Boolean(hoursValue),
    verificationNote:
      'Practo timings (10 AM–2 PM, 5 PM–8 PM, Mon–Sat) must be confirmed directly by the clinic before live publication.',
  } satisfies GovernedFact<string | null>,

  mapCoordinates: {
    value:
      latValue && lngValue
        ? {
            lat: Number(latValue),
            lng: Number(lngValue),
          }
        : null,
    status: latValue && lngValue ? 'VERIFIED' : 'NOT_PROVIDED',
    source:
      latValue && lngValue
        ? 'Environment configuration'
        : 'Awaiting verified Google Maps pin coordinates',
    publiclyPublishable: Boolean(latValue && lngValue),
    verificationNote: 'Click-to-load map embeds only once exact coordinates are verified.',
  } satisfies GovernedFact<{ lat: number; lng: number } | null>,

  directionsUrl: {
    value:
      mapsUrlValue ||
      'https://www.google.com/maps/search/?api=1&query=28+Cowley+Brown+Road+RS+Puram+Coimbatore+Tamil+Nadu',
    status: mapsUrlValue ? 'VERIFIED' : 'CLIENT_PROVIDED',
    source: mapsUrlValue
      ? 'Verified Google Maps listing URL'
      : 'Address-derived Google Maps search query (awaiting verified GBP link)',
    publiclyPublishable: true,
    verificationNote: 'Replace with exact verified Google Business Profile short URL when supplied.',
  } satisfies GovernedFact<string>,

  technologies: {
    value: [
      {
        id: 'cbct',
        name: 'Cone Beam Computed Tomography (CBCT)',
        tamilName: 'முப்பரிமாண பல் ஸ்கேன் (CBCT)',
        plainDescription:
          'Three-dimensional cross-sectional imaging used selectively when standard two-dimensional dental radiographs do not provide sufficient anatomical detail.',
        tamilPlainDescription:
          'சாதாரண 2D எக்ஸ்-ரே போதாத சிக்கலான சூழ்நிலைகளில் மட்டும் பல்லின் வேர் மற்றும் எலும்பு அமைப்பைத் துல்லியமாக அறியப் பயன்படும் முப்பரிமாணப் பரிசோதனை.',
        clinicalNeedNote:
          'CBCT imaging is recommended only according to individual clinical necessity rather than as a routine requirement for every patient.',
        tamilClinicalNeedNote:
          'ஒவ்வொரு நோயாளிக்கும் வழக்கமான கட்டாயமல்ல; மருத்துவத் தேவை உள்ளவர்களுக்கு மட்டுமே பரிந்துரைக்கப்படும்.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'intraoral-scanning',
        name: 'Intraoral Scanning',
        tamilName: 'டிஜிட்டல் பல் அளவு ஸ்கேனர்',
        plainDescription:
          'Optical surface capture that creates an accurate digital three-dimensional impression of teeth and surrounding tissues without conventional putty trays in appropriate cases.',
        tamilPlainDescription:
          'பழைய அச்சு மாவு இல்லாமல், ஒளி கேமரா மூலம் பற்கள் மற்றும் ஈறுகளின் துல்லியமான டிஜிட்டல் 3D வடிவத்தை உருவாக்கும் நவீன கருவி.',
        clinicalNeedNote:
          'Supports clear patient visualization and digital restorative communication.',
        tamilClinicalNeedNote:
          'நோயாளிகள் தங்களது பல்லின் நிலையைத் திரையில் தெளிவாகப் பார்க்கவும் சீரமைப்புத் திட்டத்திற்கும் உதவுகிறது.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'guided-surgery',
        name: 'Digitally Guided Surgery',
        tamilName: 'டிஜிட்டல் வழிகாட்டப்பட்ட அறுவை சிகிச்சை',
        plainDescription:
          'Combines three-dimensional anatomical data with custom-planned surgical templates to support precise implant positioning where clinically indicated.',
        tamilPlainDescription:
          '3D எலும்பு அளவுத் தகவல்களின் அடிப்படையில் பிரத்யேக வழிகாட்டி அச்சின் உதவியுடன் இம்பிளான்ட்டைத் துல்லியமாகப் பொருத்தும் முறை.',
        clinicalNeedNote:
          'Supports preoperative preparation and anatomical awareness alongside clinical judgment.',
        tamilClinicalNeedNote:
          'அறுவை சிகிச்சைக்கு முன்பே நரம்பு மற்றும் எலும்புப் பாதுகாப்பைத் திட்டமிட உதவுகிறது.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'digital-planning',
        name: 'Digital Treatment Planning',
        tamilName: 'டிஜிட்டல் சிகிச்சைத் திட்டமிடல்',
        plainDescription:
          'Integrates diagnostic records, digital models, and radiographic perspectives so patients can review options visually before treatment begins.',
        tamilPlainDescription:
          'பரிசோதனைத் தரவுகள், டிஜிட்டல் மாதிரிகள் மற்றும் எக்ஸ்-ரே படங்களை ஒருங்கிணைத்து சிகிச்சைத் தேர்வுகளை நோயாளிக்கு முன்னரே விளக்கும் முறை.',
        clinicalNeedNote:
          'Technology informs clinical evaluation rather than replacing professional judgment.',
        tamilClinicalNeedNote:
          'தொழில்நுட்பம் மருத்துவரின் நேரடி பரிசோதனைக்குத் துணைநிற்குமே தவிர அதற்கு மாற்றாகாது.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'sterilization',
        name: 'Structured Sterilization Practices',
        tamilName: 'ஒழுங்குபடுத்தப்பட்ட கிருமி நீக்க முறைகள்',
        plainDescription:
          'Dedicated instrument reprocessing, packaging, and hygiene protocols aligned with contemporary infection-control standards.',
        tamilPlainDescription:
          'தனித்தனியான கருவி சுத்திகரிப்பு, சீல் செய்யப்பட்ட பாக்கெட்டுகள் மற்றும் நவீன ஆட்டோகிளேவ் கிருமி நீக்க நடைமுறைகள்.',
        clinicalNeedNote:
          'Rigorous clinical hygiene is maintained across instruments and operatory surfaces without making absolute or zero-risk claims.',
        tamilClinicalNeedNote:
          'மருத்துவ நெறிமுறைகளுக்கு உட்பட்டு உயர்ந்த சுகாதாரத் தரம் தொடர்ந்து பராமரிக்கப்படுகிறது.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
    ] as const,
    status: 'CLIENT_PROVIDED',
    source: 'Client brief (Section 4)',
    publiclyPublishable: true,
    verificationNote:
      'Equipment make/model names and clinic photographs pending; never claim "first in Coimbatore" or "zero infection risk".',
  },

  unverifiedThirdPartyMetrics: {
    value: {
      practoRecommendation: '98% from 574 patient votes',
    },
    status: 'PENDING_VERIFICATION',
    source: 'Practo research note',
    publiclyPublishable: false,
    verificationNote:
      'Never display unverified ratings, vote counts, or scraped patient reviews on the public website.',
  } satisfies GovernedFact<{ practoRecommendation: string }>,

  officialLogoAsset: {
    value: null,
    status: 'NOT_PROVIDED',
    source: 'Awaiting official clinic logo file',
    publiclyPublishable: false,
    verificationNote: 'Never invent a fake clinic emblem; use typographic wordmark.',
  } satisfies GovernedFact<string | null>,

  clinicPhotos: {
    value: [
      '/images/clinic/bellie-reception.webp',
      '/images/clinic/operatory-teamwork.webp',
      '/images/clinic/clinical-care-suite.webp',
      '/images/clinic/operatory-consultation.webp',
      '/images/doctor/dr-vishnu-loupes.webp',
      '/images/doctor/dr-vishnu-endodontics.webp',
      '/images/doctor/dr-vishnu-restorative.webp',
      '/images/doctor/dr-vishnu-focused.webp',
      '/images/doctor/dr-vishnu-examination.webp',
    ] as readonly string[],
    status: 'VERIFIED',
    source: 'Client-supplied authentic clinic and clinical photography (10 distinct plates)',
    publiclyPublishable: true,
    verificationNote: 'Genuine photographs of Dr. Vishnu, clinical care team, and Bellie Dental Clinic.',
  } satisfies GovernedFact<readonly string[]>,
} as const;

export const serviceScopeRegistry: readonly ConfirmedServiceScope[] = [
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment & Endodontics',
    clinicalArea: 'Endodontics',
    serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF',
    verifiedNote:
      'Listed in client biography; individual procedure list and clinical review awaiting final clinic confirmation.',
  },
  {
    slug: 'conservative-dentistry',
    title: 'Conservative Dentistry & Tooth Preservation',
    clinicalArea: 'Conservative Dentistry',
    serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF',
    verifiedNote:
      'Listed in client biography; scope and patient education copy pending final clinical approval.',
  },
  {
    slug: 'dental-implants',
    title: 'Dental Implants & Guided Placement',
    clinicalArea: 'Implant Dentistry',
    serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF',
    verifiedNote:
      'Listed in client biography; scope and clinical protocols pending final clinic confirmation.',
  },
  {
    slug: 'digital-dentistry',
    title: 'Digital Dentistry & Diagnostic Planning',
    clinicalArea: 'Digital Workflows',
    serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF',
    verifiedNote:
      'Client-supplied focus area covering CBCT, intraoral scanning, and guided planning.',
  },
  {
    slug: 'restorative-dentistry',
    title: 'Restorative Dentistry',
    clinicalArea: 'Restorative Care',
    serviceStatus: 'EDUCATIONAL_PREVIEW_PENDING_SIGN_OFF',
    verifiedNote:
      'Listed in client biography; full restorative service confirmation pending.',
  },
] as const;

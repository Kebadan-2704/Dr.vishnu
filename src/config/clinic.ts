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
        plainDescription:
          'Three-dimensional cross-sectional imaging used selectively when standard two-dimensional dental radiographs do not provide sufficient anatomical detail.',
        clinicalNeedNote:
          'CBCT imaging is recommended only according to individual clinical necessity rather than as a routine requirement for every patient.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'intraoral-scanning',
        name: 'Intraoral Scanning',
        plainDescription:
          'Optical surface capture that creates an accurate digital three-dimensional impression of teeth and surrounding tissues without conventional putty trays in appropriate cases.',
        clinicalNeedNote:
          'Supports clear patient visualization and digital restorative communication.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'guided-surgery',
        name: 'Digitally Guided Surgery',
        plainDescription:
          'Combines three-dimensional anatomical data with custom-planned surgical templates to support precise implant positioning where clinically indicated.',
        clinicalNeedNote:
          'Supports preoperative preparation and anatomical awareness alongside clinical judgment.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'digital-planning',
        name: 'Digital Treatment Planning',
        plainDescription:
          'Integrates diagnostic records, digital models, and radiographic perspectives so patients can review options visually before treatment begins.',
        clinicalNeedNote:
          'Technology informs clinical evaluation rather than replacing professional judgment.',
        equipmentModelStatus: 'NOT_PROVIDED',
      },
      {
        id: 'sterilization',
        name: 'Structured Sterilization Practices',
        plainDescription:
          'Dedicated instrument reprocessing, packaging, and hygiene protocols aligned with contemporary infection-control standards.',
        clinicalNeedNote:
          'Rigorous clinical hygiene is maintained across instruments and operatory surfaces without making absolute or zero-risk claims.',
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
    value: [] as readonly string[],
    status: 'NOT_PROVIDED',
    source: 'Awaiting real interior/exterior/equipment photography',
    publiclyPublishable: false,
    verificationNote: 'Never represent AI-generated interiors as the actual clinic.',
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

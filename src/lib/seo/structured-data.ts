import { siteConfig } from '@/config/site';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

function absoluteAssetUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  const base = siteConfig.siteUrl.replace(/\/$/, '');
  return path.startsWith('http') ? path : `${base}${path}`;
}

export function buildWebsiteJsonLd() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    inLanguage: ['en-IN', 'ta-IN'],
    publisher: {
      '@id': `${baseUrl}/#clinic`,
    },
  };
}

export function buildDoctorPersonJsonLd() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();
  const portraitUrl = absoluteAssetUrl(doctor.portraitSrc);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#doctor`,
    name: doctor.workingName,
    jobTitle: doctor.profession,
    image: portraitUrl,
    url: `${baseUrl}/about`,
    knowsLanguage: ['en-IN', 'ta-IN'],
    worksFor: {
      '@id': `${baseUrl}/#clinic`,
      '@type': 'Dentist',
      name: clinic.name,
      address: clinic.address
        ? {
            '@type': 'PostalAddress',
            streetAddress: `${clinic.address.line1}, ${clinic.address.area}`,
            addressLocality: clinic.address.city,
            addressRegion: clinic.address.state,
            addressCountry: 'IN',
          }
        : undefined,
    },
    knowsAbout: [...doctor.clinicalFocusAreas],
  };
}

export function buildClinicJsonLd() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const clinic = getPublicClinicProfile();
  const doctor = getPublicDoctorProfile();
  const images = [
    absoluteAssetUrl(doctor.portraitSrc),
    ...clinic.clinicPhotos.slice(0, 4).map((p) => absoluteAssetUrl(p)),
  ].filter((u): u is string => Boolean(u));

  return {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'MedicalClinic'],
    '@id': `${baseUrl}/#clinic`,
    name: clinic.name,
    description:
      'Bellie Dental Clinic in R.S. Puram, Coimbatore — serving patients since the late 1960s with root canal care, conservative dentistry, dental implants, and modern diagnostic workflows.',
    url: siteConfig.siteUrl,
    mainEntityOfPage: `${baseUrl}/bellie-dental`,
    image: images.length > 0 ? images : undefined,
    medicalSpecialty: 'Dentistry',
    availableLanguage: ['English', 'Tamil'],
    isAcceptingNewPatients: true,
    currenciesAccepted: 'INR',
    areaServed: [
      { '@type': 'Place', name: 'R.S. Puram, Coimbatore' },
      { '@type': 'Place', name: 'Race Course, Coimbatore' },
      { '@type': 'Place', name: 'Saibaba Colony, Coimbatore' },
      { '@type': 'Place', name: 'Gandhipuram, Coimbatore' },
      { '@type': 'Place', name: 'Town Hall, Coimbatore' },
      { '@type': 'City', name: 'Coimbatore' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dental & Endodontic Clinical Focus Areas',
      itemListElement: doctor.clinicalFocusAreas.map((serviceName) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: serviceName,
        },
      })),
    },
    availableService: doctor.clinicalFocusAreas.map((serviceName) => ({
      '@type': 'MedicalProcedure',
      name: serviceName,
    })),
    founder: clinic.founder
      ? {
          '@type': 'Person',
          name: clinic.founder,
        }
      : undefined,
    employee: {
      '@id': `${baseUrl}/#doctor`,
      '@type': 'Person',
      name: doctor.workingName,
      jobTitle: doctor.profession,
    },
    address: clinic.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: `${clinic.address.line1}, ${clinic.address.area}, ${clinic.address.landmark}`,
          addressLocality: clinic.address.city,
          addressRegion: clinic.address.state,
          addressCountry: 'IN',
        }
      : undefined,
    hasMap: clinic.directionsUrl ?? undefined,
    sameAs: clinic.directionsUrl ? [clinic.directionsUrl] : undefined,
    telephone: clinic.phone ?? undefined,
    email: clinic.email ?? undefined,
    openingHours: clinic.workingHours ?? undefined,
    geo: clinic.mapCoordinates
      ? {
          '@type': 'GeoCoordinates',
          latitude: clinic.mapCoordinates.lat,
          longitude: clinic.mapCoordinates.lng,
        }
      : undefined,
  };
}

export function buildFaqJsonLd(
  faqs: readonly { readonly question: string; readonly answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbEntry[]) {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

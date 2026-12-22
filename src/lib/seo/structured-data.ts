import { siteConfig } from '@/config/site';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';
import type { EducationalArticle } from '@/content/articles/insights';

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    inLanguage: ['en-IN', 'ta-IN'],
  };
}

export function buildDoctorPersonJsonLd() {
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: doctor.workingName,
    jobTitle: doctor.profession,
    url: `${siteConfig.siteUrl}/about`,
    worksFor: {
      '@type': 'MedicalClinic',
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
  const clinic = getPublicClinicProfile();
  const doctor = getPublicDoctorProfile();

  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'Dentist'],
    name: clinic.name,
    url: `${siteConfig.siteUrl}/bellie-dental`,
    medicalSpecialty: 'Dentistry',
    founder: clinic.founder
      ? {
          '@type': 'Person',
          name: clinic.founder,
        }
      : undefined,
    employee: {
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

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(article: EducationalArticle) {
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    url: `${siteConfig.siteUrl}/insights/${article.slug}`,
    author: {
      '@type': 'Person',
      name: doctor.workingName,
      jobTitle: doctor.profession,
    },
    publisher: {
      '@type': 'Organization',
      name: clinic.name,
    },
    dateModified: article.clinicalReview.lastReviewedDate ?? undefined,
    articleSection: article.category,
    isAccessibleForFree: true,
  };
}

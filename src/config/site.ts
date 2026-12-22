import type { LocalizedText } from '@/types/governance';

export interface NavItem {
  readonly href: string;
  readonly label: LocalizedText;
}

export const siteConfig = {
  siteName: 'Dr. Vishnu — Bellie Dental Clinic',
  shortBrand: 'Dr. Vishnu',
  clinicTag: 'Bellie Dental Clinic · Coimbatore',
  brandConcept: 'THE ART OF PRECISION',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  localeDefault: 'en' as const,
  primaryNav: [
    { href: '/about', label: { en: 'About', ta: 'மருத்துவர்' } },
    { href: '/journey', label: { en: 'Journey', ta: 'பயணம்' } },
    { href: '/expertise', label: { en: 'Expertise', ta: 'சிகிச்சைகள்' } },
    { href: '/technology', label: { en: 'Technology', ta: 'தொழில்நுட்பம்' } },
    { href: '/bellie-dental', label: { en: 'Bellie Dental', ta: 'பெல்லி டென்டல்' } },
    { href: '/insights', label: { en: 'Insights', ta: 'கட்டுரைகள்' } },
  ] satisfies readonly NavItem[],
  secondaryNav: [
    { href: '/legacy', label: { en: 'Family Legacy', ta: 'குடும்ப மரபு' } },
    { href: '/gallery', label: { en: 'Gallery', ta: 'புகைப்படங்கள்' } },
    { href: '/patient-resources', label: { en: 'Patient Resources', ta: 'நோயாளர் வழிகாட்டி' } },
    { href: '/faq', label: { en: 'FAQ', ta: 'கேள்விகள்' } },
    { href: '/contact', label: { en: 'Contact', ta: 'தொடர்பு' } },
    { href: '/appointment', label: { en: 'Appointment', ta: 'நேர முன்பதிவு' } },
  ] satisfies readonly NavItem[],
  legalNav: [
    { href: '/privacy', label: { en: 'Privacy Policy', ta: 'தனியுரிமைக் கொள்கை' } },
    { href: '/medical-disclaimer', label: { en: 'Medical Disclaimer', ta: 'மருத்துவ பொறுப்புத் துறப்பு' } },
    { href: '/accessibility', label: { en: 'Accessibility', ta: 'அணுகல்தன்மை' } },
  ] satisfies readonly NavItem[],
} as const;

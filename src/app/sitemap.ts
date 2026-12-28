import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const now = new Date();

  return [
    '',
    '/about',
    '/journey',
    '/legacy',
    '/bellie-dental',
    '/gallery',
    '/faq',
    '/appointment',
    '/contact',
    '/privacy',
    '/medical-disclaimer',
    '/accessibility',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
}

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { expertiseAreas } from '@/content/expertise/areas';
import { educationalArticles } from '@/content/articles/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/journey',
    '/expertise',
    '/technology',
    '/legacy',
    '/bellie-dental',
    '/gallery',
    '/patient-resources',
    '/insights',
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

  const expertiseRoutes = expertiseAreas.map((area) => ({
    url: `${baseUrl}/expertise/${area.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const articleRoutes = educationalArticles.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...expertiseRoutes, ...articleRoutes];
}

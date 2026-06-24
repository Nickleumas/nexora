import type { MetadataRoute } from 'next';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { locales } from '@/i18n/request';

/**
 * Sitemap with hreflang alternates for each locale. Home page gets top
 * priority, Phase 2 pages all get 0.7 since they're informational.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = PLACEHOLDERS.siteUrl;
  const paths = [
    '',
    '/about',
    '/services',
    '/how-it-works',
    '/partners',
    '/faq',
    '/contact'
  ];
  const now = new Date();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${base}/${l}${path}`])
        )
      }
    }))
  );
}

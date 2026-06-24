import type { MetadataRoute } from 'next';
import { PLACEHOLDERS } from '@/lib/placeholders';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/']
      }
    ],
    sitemap: `${PLACEHOLDERS.siteUrl}/sitemap.xml`,
    host: PLACEHOLDERS.siteUrl
  };
}

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { PLACEHOLDERS } from '@/lib/placeholders';
import type { Locale } from '@/i18n/request';

const SITE_URL = PLACEHOLDERS.siteUrl;

/**
 * Generate locale-aware Metadata for a Phase 2 page.
 *
 * Expects translation keys under `meta.<pageKey>` with `title` and
 * `description`. Produces the same canonical/hreflang/OG shape as the
 * layout default but with a page-specific title and description.
 */
export async function pageMetadata({
  locale,
  pageKey,
  path
}: {
  locale: Locale;
  pageKey:
    | 'about'
    | 'services'
    | 'howItWorks'
    | 'partners'
    | 'faq'
    | 'contact'
    | 'intake';
  path: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${pageKey}` });
  const siteTitle = 'NEXORA';
  const title = t('title');
  const description = t('description');
  const localizedPath = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: {
        en: `/en${path}`,
        he: `/he${path}`,
        'x-default': `/en${path}`
      }
    },
    openGraph: {
      type: 'website',
      siteName: siteTitle,
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: locale === 'he' ? ['en_US'] : ['he_IL'],
      url: `${SITE_URL}${localizedPath}`,
      title: `${title} · ${siteTitle}`,
      description,
      images: [
        {
          url: '/og-image.svg',
          width: 1200,
          height: 630,
          alt: siteTitle
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${siteTitle}`,
      description,
      images: ['/og-image.svg']
    }
  };
}

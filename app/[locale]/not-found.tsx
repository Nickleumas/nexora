'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * Simple on-brand 404. Keeps the warm palette, offers one way back.
 */
export default function NotFound() {
  const locale = useLocale();
  const t = useTranslations('notFound');
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-bone text-ink px-6">
      <div className="text-center max-w-md">
        <p className={`${body} label-caps text-clay mb-4`}>404</p>
        <h1 className={`${headline} text-4xl md:text-5xl leading-tight`}>
          {t('title')}
        </h1>
        <p className={`italic-serif text-ink-soft mt-4 text-lg`}>
          {t('italic')}
        </p>
        <Link
          href={`/${locale}`}
          className={`${body} label-caps pill-arrow mt-10 inline-flex rounded-sharp bg-ink px-6 py-3 text-bone border border-ink transition-colors hover:bg-clay hover:border-clay`}
        >
          <span>{t('cta')}</span>
          <svg className="pill-arrow__icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </main>
  );
}

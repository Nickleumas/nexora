'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

/**
 * Closing CTA that every Phase 2 page ends with. Keeps a single pattern
 * across the site: eyebrow → italic serif line → two pills (primary Calendly,
 * secondary Contact page).
 *
 * The `variant` prop lets each page pick the background so the bone/sand
 * rhythm doesn't double up with the preceding section.
 */
export default function CTABlock({
  namespace = 'cta',
  variant = 'sand'
}: {
  namespace?: string;
  variant?: 'sand' | 'bone';
}) {
  const t = useTranslations(namespace);
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const background = variant === 'sand' ? 'bg-sand' : 'bg-bone';

  return (
    <section className={`${background} text-ink`}>
      <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28 lg:px-10">
        <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>

        <p
          className={`${headline} text-ink mx-auto max-w-2xl text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-[44px]`}
        >
          {t('headline')}
        </p>

        <p className={`italic-serif mt-5 text-lg text-ink-soft md:text-xl`}>
          {t('italic')}
        </p>

        <div
          className={`${body} mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5`}
        >
          <a
            href={PLACEHOLDERS.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label-caps pill-arrow rounded-pill inline-flex min-w-[240px] items-center justify-center border border-ink bg-ink px-8 py-3.5 text-bone transition-colors hover:border-clay hover:bg-clay"
          >
            <span>{tNav('consultation')}</span>
            <Arrow />
          </a>
          <Link
            href={`/${locale}/contact`}
            className="label-caps pill-arrow rounded-pill inline-flex min-w-[200px] items-center justify-center border border-ink/40 px-8 py-3.5 text-ink transition-colors hover:border-ink hover:bg-ink/5"
          >
            <span>{tNav('contact')}</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

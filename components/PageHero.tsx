'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * Compact hero used at the top of every Phase 2 page. Shorter than the
 * home-page hero, no background photo by default, sits on the warm bone
 * surface so it hands off cleanly into the rest of the page.
 *
 * Reads `eyebrow`, `headline`, and `italic` from the provided namespace
 * (e.g. `aboutHero`, `servicesHero`). Each page gets its own namespace so the
 * translations stay grouped.
 */
export default function PageHero({ namespace }: { namespace: string }) {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-5xl px-6 pb-14 pt-32 text-center md:pb-20 md:pt-40 lg:px-10 lg:pb-24 lg:pt-44">
        <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>

        <h1
          className={`${headline} text-ink mx-auto max-w-4xl text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[72px]`}
        >
          {t('headline')}
        </h1>

        <p
          className={`italic-serif mx-auto mt-6 max-w-2xl text-lg text-ink-soft md:text-xl`}
        >
          {t('italic')}
        </p>

        <div aria-hidden="true" className="mx-auto mt-10 h-px w-12 bg-taupe/40" />
      </div>
    </section>
  );
}

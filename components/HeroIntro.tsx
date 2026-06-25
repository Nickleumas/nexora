'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

/**
 * Intro block directly beneath the video-only hero. Carries the headline,
 * italic tagline, supporting paragraph, and the primary/secondary CTAs that
 * previously overlaid the hero video — now on a clean light surface.
 */
export default function HeroIntro() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28 lg:px-10">
        <h1
          className={`${headline} mx-auto max-w-3xl text-ink leading-[1.08] tracking-tight text-3xl sm:text-4xl md:text-5xl`}
        >
          {t('headline')}
        </h1>

        <p className={`italic-serif mx-auto mt-5 max-w-2xl text-lg text-ink-soft md:text-xl`}>
          {t('italic')}
        </p>

        <p
          className={`${body} mx-auto mt-4 max-w-xl text-[15px] leading-[1.7] text-ink-soft/90 md:text-base`}
        >
          {t('subheadline')}
        </p>

        <div
          className={`${body} mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 md:mt-10`}
        >
          <Link
            href={`/${locale}/contact#contact-form`}
            className="label-caps pill-arrow inline-flex min-w-[240px] items-center justify-center rounded-sharp border border-ink bg-ink px-8 py-3.5 text-bone transition-colors hover:border-clay hover:bg-clay"
          >
            <span>{t('primaryCta')}</span>
            <Arrow />
          </Link>
          <a
            href="#value"
            className="label-caps pill-arrow inline-flex min-w-[200px] items-center justify-center rounded-sharp border border-ink/40 px-8 py-3.5 text-ink transition-colors hover:border-ink hover:bg-ink/5"
          >
            <span>{t('secondaryCta')}</span>
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

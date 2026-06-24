'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function HowItWorksTimeline() {
  const t = useTranslations('howItWorks.timeline');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const items = ['one', 'two', 'three', 'four'] as const;

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>
          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-5xl`}
          >
            {t('heading')}
          </h2>
          <p
            className={`italic-serif mt-4 text-lg text-ink-soft md:text-xl`}
          >
            {t('italic')}
          </p>
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe/40" />
        </div>

        <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2 md:gap-10 lg:gap-14">
          {items.map((key) => (
            <li key={key} className="border-s border-taupe/50 ps-6">
              <p className={`${body} label-caps text-clay`}>
                {t(`items.${key}.phase`)}
              </p>
              <p className={`${headline} mt-3 text-xl text-ink md:text-2xl`}>
                {t(`items.${key}.title`)}
              </p>
              <p
                className={`${body} mt-3 text-[15px] leading-[1.75] text-ink-soft/90`}
              >
                {t(`items.${key}.body`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

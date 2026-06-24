'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function ContactOffices() {
  const t = useTranslations('contact.offices');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const cities = ['telAviv', 'jerusalem', 'miami'] as const;

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>
          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-5xl`}
          >
            {t('heading')}
          </h2>
          <p className={`italic-serif mt-4 text-lg text-ink-soft md:text-xl`}>
            {t('italic')}
          </p>
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe/40" />
        </div>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          {cities.map((city) => (
            <li key={city} className="text-center">
              <p className={`${headline} text-2xl text-ink md:text-3xl`}>
                {t(`items.${city}.city`)}
              </p>
              <div aria-hidden="true" className="mx-auto mt-5 h-px w-8 bg-taupe/40" />
              <p
                className={`${body} mt-5 text-[15px] leading-[1.75] text-ink-soft/90`}
              >
                {t(`items.${city}.note`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

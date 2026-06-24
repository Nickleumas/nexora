'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * A quiet trust strip below the hero. It names the advisory posture, network
 * shape, and languages without turning the page into a metrics pitch.
 */
export default function TrustBar() {
  const t = useTranslations('trustBar');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const items = ['one', 'three', 'four'] as const;

  return (
    <section className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-16 lg:px-10">
        <p className={`${body} label-caps mb-8 text-center text-taupe md:mb-10`}>
          {t('eyebrow')}
        </p>
        <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3 md:gap-8 lg:gap-12">
          {items.map((key) => (
            <li key={key} className="text-center">
              <p
                className={`${headline} text-xl leading-[1.25] text-bone md:text-[22px] lg:text-2xl`}
              >
                {t(`items.${key}.value`)}
              </p>
              <div aria-hidden="true" className="mx-auto mt-4 h-px w-8 bg-taupe/60" />
              <p
                className={`${body} mt-4 text-xs leading-[1.6] text-bone/60 md:text-[13px]`}
              >
                {t(`items.${key}.label`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

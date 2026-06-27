'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

type ServiceKey = 'acquisition' | 'sellSide' | 'operational';

/**
 * A single service line: eyebrow, heading, italic line, body, and 4-5
 * numbered deliverables. Alternates background (bone / sand) across the three
 * lines by passing `variant`. The numbered list is a quiet rhythm, not a
 * feature grid.
 */
export default function ServiceLine({
  serviceKey,
  variant = 'bone'
}: {
  serviceKey: ServiceKey;
  variant?: 'bone' | 'sand';
}) {
  const t = useTranslations(`services.${serviceKey}`);
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const background = variant === 'sand' ? 'bg-sand' : 'bg-bone';
  const itemKeys = ['one', 'two', 'three', 'four', 'five'] as const;

  return (
    <section className={`${background} text-ink`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:gap-14 md:py-28 lg:px-10 lg:py-32">
        <div className="md:col-span-5">
          {t('eyebrow') ? (
            <p className={`${body} label-caps mb-5 text-clay`}>
              {t('eyebrow')}
            </p>
          ) : null}

          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-5xl`}
          >
            {t('heading')}
          </h2>

          <p className={`italic-serif mt-4 text-lg text-ink-soft md:text-xl`}>
            {t('italic')}
          </p>

          <div aria-hidden="true" className="my-8 h-px w-12 bg-taupe/40" />

          <p
            className={`${body} max-w-xl text-[15px] leading-[1.75] text-ink-soft/90 md:text-base`}
          >
            {t('body')}
          </p>
        </div>

        <div className="md:col-span-7 md:ps-6 lg:ps-12">
          <ul className={`${body} space-y-5 md:space-y-6`}>
            {itemKeys.map((key, i) => (
              <li key={key} className="flex gap-5 border-b border-silver/40 pb-5 last:border-b-0">
                <span
                  aria-hidden="true"
                  className={`${headline} flex-none text-taupe text-lg leading-[1.5] w-8`}
                >
                  0{i + 1}
                </span>
                <p className={`${body} flex-1 text-[15px] leading-[1.7] text-ink-soft md:text-base`}>
                  {t(`items.${key}`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

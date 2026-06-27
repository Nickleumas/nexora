'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * The five-step process, laid out as a vertical editorial rhythm rather than a
 * card grid. Each step: oversized serif numeral on the left (paired across RTL
 * via `ps-*`), title + body on the right, hairline rule between items.
 */
export default function HowItWorksSteps() {
  const t = useTranslations('howItWorks.steps');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const keys = ['one', 'two', 'three', 'four', 'five'] as const;

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 lg:px-10 lg:py-32">
        <ol className="relative">
          {keys.map((key, i) => (
            <li
              key={key}
              className={[
                'grid grid-cols-12 gap-6 py-10 md:gap-10 md:py-14 lg:py-16',
                i > 0 ? 'border-t border-silver/50' : ''
              ].join(' ')}
            >
              <div className="col-span-12 md:col-span-3">
                <span
                  aria-hidden="true"
                  className={`${headline} text-taupe text-5xl leading-none md:text-6xl lg:text-7xl`}
                >
                  {t(`${key}.number`)}
                </span>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h3
                  className={`${headline} text-ink text-2xl leading-[1.25] md:text-3xl lg:text-[32px]`}
                >
                  {t(`${key}.title`)}
                </h3>
                <div className="mt-4 max-w-2xl space-y-4">
                  {(t.raw(`${key}.body`) as string[]).map((paragraph, j) => (
                    <p
                      key={j}
                      className={`${body} text-[15px] leading-[1.75] text-ink-soft/90 md:text-base`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

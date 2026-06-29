'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

type Category = 'legal' | 'financial' | 'technical' | 'build';

/**
 * The four partner categories, laid out as a 2x2 editorial grid on desktop
 * and a single column on mobile. Each cell is a quiet card on sand, numbered
 * 01–04 with a name, a descriptive line, and a supporting paragraph.
 */
export default function PartnersCategories() {
  const t = useTranslations('partners.categories');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const categories: Category[] = ['legal', 'financial', 'technical', 'build'];

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          {categories.map((cat, i) => (
            <article
              key={cat}
              className="rounded-sharp border border-silver/60 bg-bone/60 p-8 md:p-10"
            >
              <span
                aria-hidden="true"
                className={`${headline} text-taupe text-[22px]`}
              >
                0{i + 1}
              </span>
              <h2
                className={`${headline} mt-4 text-2xl leading-[1.2] text-ink md:text-3xl`}
              >
                {t(`${cat}.title`)}
              </h2>
              <div aria-hidden="true" className="my-6 h-px w-10 bg-taupe/40" />
              <div className="space-y-4">
                {(t.raw(`${cat}.body`) as string[]).map((paragraph, j) => (
                  <p
                    key={j}
                    className={`${body} text-[15px] leading-[1.75] text-ink-soft/90`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

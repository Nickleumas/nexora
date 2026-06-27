'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function AboutIntro() {
  const t = useTranslations('about.intro');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);
  const paragraphs = t.raw('body') as string[];

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-prose-tight px-6 pb-24 pt-4 text-center md:pb-32">
        <h2
          className={`${headline} text-ink text-3xl leading-[1.15] md:text-4xl lg:text-[40px]`}
        >
          {t('heading')}
        </h2>

        <div aria-hidden="true" className="mx-auto my-9 h-px w-12 bg-taupe/40" />

        <div className="space-y-6">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={`${headline} text-ink text-[20px] leading-[1.55] md:text-[22px]`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <p className={`${body} label-caps mt-10 text-ink-soft/75`}>
          {t('closing')}
        </p>
      </div>
    </section>
  );
}

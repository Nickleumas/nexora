'use client';

import { useLocale, useTranslations } from 'next-intl';
import { headlineFont } from '@/lib/typography';

export default function PartnersIntro() {
  const t = useTranslations('partners.intro');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const paragraphs = t.raw('body') as string[];

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-prose-tight px-6 pb-20 pt-2 text-center md:pb-24">
        <div className="space-y-6">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={`${headline} text-ink text-[22px] leading-[1.55] md:text-[26px]`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function AboutClosing() {
  const t = useTranslations('about.closingNote');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-prose-tight px-6 py-20 text-center md:py-28">
        <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>

        <p
          className={`italic-serif text-ink text-[22px] leading-[1.55] md:text-2xl lg:text-[26px]`}
        >
          {t('body')}
        </p>
      </div>
    </section>
  );
}

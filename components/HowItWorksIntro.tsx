'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function HowItWorksIntro() {
  const t = useTranslations('howItWorks.intro');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-prose-tight px-6 pb-20 pt-2 text-center md:pb-24">
        <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>
        <p
          className={`${headline} text-ink text-[22px] leading-[1.55] md:text-[26px]`}
        >
          {t('body')}
        </p>
      </div>
    </section>
  );
}

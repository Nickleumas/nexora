'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function PartnersTrust() {
  const t = useTranslations('partners.trust');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-prose-tight px-6 py-20 text-center md:py-28">
        <p className={`${body} label-caps mb-5 text-clay`}>{t('eyebrow')}</p>

        <p
          className={`${headline} text-ink text-[22px] leading-[1.55] md:text-[26px]`}
        >
          {t('body')}
        </p>

        <div aria-hidden="true" className="mx-auto my-8 h-px w-12 bg-taupe/40" />

        <p className={`italic-serif text-ink-soft text-xl md:text-2xl`}>
          {t('closing')}
        </p>
      </div>
    </section>
  );
}

'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * Principal profile — the single highest-conversion addition per the
 * Phase 2 roadmap. Portrait placeholder on the left, named bio + italic
 * signed note + signature script on the right.
 *
 * The portrait placeholder is a warm monogram surface. When a real portrait
 * arrives, drop it in `/public/principal.jpg` and swap the <div> for an
 * <Image>.
 */
export default function AboutPrincipal() {
  const t = useTranslations('about.principal');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:gap-14 md:py-28 lg:px-10 lg:py-32">
        {/* Portrait panel — placeholder until the client provides a photo. */}
        <div className="md:col-span-5">
          <div
            aria-hidden="true"
            className="relative h-[420px] w-full overflow-hidden bg-bone md:h-[560px] lg:h-[640px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-bone via-bone to-sand" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`${headline} text-[180px] leading-none text-taupe/30 md:text-[220px]`}>
                S
              </span>
            </div>
            <div className="absolute bottom-6 start-6">
              <p className={`${body} label-caps text-clay`}>
                {t('role')}
              </p>
              <p className={`${headline} mt-1 text-2xl text-ink md:text-3xl`}>
                {t('name')}
              </p>
            </div>
          </div>
        </div>

        {/* Copy panel */}
        <div className="md:col-span-7 md:ps-6 lg:ps-12">
          <p className={`${body} label-caps mb-5 text-clay`}>
            {t('eyebrow')}
          </p>

          <p
            className={`${headline} text-ink text-3xl leading-[1.2] tracking-tight md:text-4xl lg:text-5xl`}
          >
            {t('name')}
          </p>

          <p className={`italic-serif mt-3 text-lg text-ink-soft md:text-xl`}>
            {t('role')}
          </p>

          <div aria-hidden="true" className="my-8 h-px w-12 bg-taupe" />

          <p
            className={`${body} max-w-xl text-[15px] leading-[1.75] text-ink-soft/95 md:text-base`}
          >
            {t('bio')}
          </p>

          <div
            className={`italic-serif mt-10 border-s-2 border-taupe ps-6 text-xl text-ink md:text-2xl`}
          >
            {t('italicNote')}
          </div>

          <p className={`${headline} mt-6 text-2xl text-ink-soft md:text-3xl`}>
            — {t('signature')}
          </p>
        </div>
      </div>
    </section>
  );
}

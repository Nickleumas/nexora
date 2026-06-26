'use client';

import { useTranslations } from 'next-intl';

export default function AboutClosing() {
  const t = useTranslations('about.closingNote');

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-prose-tight px-6 py-20 text-center md:py-28">
        <p
          className={`italic-serif text-ink text-[22px] leading-[1.55] md:text-2xl lg:text-[26px]`}
        >
          {t('body')}
        </p>
      </div>
    </section>
  );
}

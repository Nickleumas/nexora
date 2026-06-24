'use client';

import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

export default function AboutPrinciples() {
  const t = useTranslations('about.principles');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const items = [
    { key: 'one', title: t('items.one.title'), body: t('items.one.body') },
    { key: 'two', title: t('items.two.title'), body: t('items.two.body') },
    { key: 'three', title: t('items.three.title'), body: t('items.three.body') }
  ];

  return (
    <section className="bg-bone text-ink">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className={`${body} label-caps mb-5 text-clay`}>
            {t('eyebrow')}
          </p>
          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-5xl`}
          >
            {t('heading')}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe/40" />
        </div>

        <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {items.map((item, i) => (
            <li key={item.key}>
              <span
                aria-hidden="true"
                className={`${headline} text-taupe text-[22px]`}
              >
                0{i + 1}
              </span>
              <div aria-hidden="true" className="mt-4 h-px w-8 bg-taupe/50" />
              <p className={`${headline} mt-6 text-xl text-ink md:text-2xl`}>
                {item.title}
              </p>
              <p
                className={`${body} mt-4 text-[15px] leading-[1.75] text-ink-soft/90`}
              >
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

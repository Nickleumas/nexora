'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

/**
 * Editorial split section — image panel + copy panel on warm sand background.
 * Mirrors the Halton "Luxury Downtown Living" treatment: an architectural
 * image, a serif heading, and three quiet differentiators as a bulleted rhythm.
 *
 * Lives between the value proposition and footer and gives the page a third
 * compositional beat.
 */
export default function EditorialSplit() {
  const t = useTranslations('editorial');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const bullets = [
    { key: 'one', title: t('bullets.one.title'), body: t('bullets.one.body') },
    { key: 'two', title: t('bullets.two.title'), body: t('bullets.two.body') },
    { key: 'three', title: t('bullets.three.title'), body: t('bullets.three.body') }
  ];

  return (
    <section id="editorial" className="bg-sand text-ink">
      <div
        ref={ref}
        className={[
          'mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:gap-14 md:py-28 lg:px-10 lg:py-32',
          'motion-fade transition-all duration-[900ms] ease-out',
          inView ? 'opacity-100 translate-y-0 motion-fade--in' : 'opacity-0 translate-y-4'
        ].join(' ')}
      >
        {/* Image panel — client can swap /public/arch-placeholder.svg for a photograph. */}
        <div className="md:col-span-5">
          <div
            className="h-[420px] w-full rounded-sharp border border-silver/60 bg-cover bg-center md:h-[560px] lg:h-[640px]"
            style={{ backgroundImage: `url(${PLACEHOLDERS.editorialImage})` }}
            aria-hidden="true"
          />
        </div>

        {/* Copy panel */}
        {/* ps-* = padding-inline-start; flips automatically in RTL. */}
        <div className="md:col-span-7 md:ps-6 lg:ps-12">
          <p className={`${body} label-caps text-clay mb-5`}>{t('eyebrow')}</p>

          <h2
            className={`${headline} text-ink text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tight`}
          >
            {t('heading')}
          </h2>

          <p className={`italic-serif mt-4 text-lg md:text-xl text-ink-soft`}>
            {t('italic')}
          </p>

          <p
            className={`${body} mt-6 max-w-xl text-[15px] leading-[1.75] text-ink-soft/95 md:text-base`}
          >
            {t('body')}
          </p>

          <div aria-hidden="true" className="my-8 h-px w-12 bg-taupe/40" />

          <ul className={`${body} space-y-6 md:space-y-7 max-w-xl`}>
            {bullets.map((b, i) => (
              <li key={b.key} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className={`${headline} flex-none text-taupe text-lg leading-[1.5] w-6`}
                >
                  0{i + 1}
                </span>
                <div>
                  <p className={`${body} text-[15px] font-medium text-ink`}>{b.title}</p>
                  <p className={`${body} mt-1.5 text-sm md:text-[15px] text-ink-soft/90 leading-[1.65]`}>
                    {b.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href={`/${locale}/how-it-works`}
            className={`${body} label-caps pill-arrow mt-10 inline-flex items-center rounded-sharp bg-ink px-6 py-3 text-bone border border-ink transition-colors hover:bg-clay hover:border-clay`}
          >
            <span>{t('cta')}</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

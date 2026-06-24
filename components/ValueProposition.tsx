'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

/**
 * Warm bone band beneath the hero. Typography-forward — editorial, not
 * decorative. Pattern: eyebrow (small caps) → italic serif tagline →
 * short rule → serif body prose → closing small caps line.
 */
export default function ValueProposition() {
  const t = useTranslations('value');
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
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="value" className="bg-bone text-ink" aria-labelledby="value-eyebrow">
      <div
        ref={ref}
        className={[
          'mx-auto max-w-prose-tight px-6 py-24 text-center md:py-32 lg:py-40',
          'motion-fade transition-all duration-[900ms] ease-out',
          inView ? 'opacity-100 translate-y-0 motion-fade--in' : 'opacity-0 translate-y-4'
        ].join(' ')}
      >
        <p id="value-eyebrow" className={`${body} label-caps text-clay mb-5`}>
          {t('eyebrow')}
        </p>

        <p className={`italic-serif text-ink-soft text-lg md:text-xl`}>
          {t('italic')}
        </p>

        <div aria-hidden="true" className="mx-auto my-9 h-px w-12 bg-taupe/40" />

        <p
          className={`${body} text-ink-soft text-base leading-[1.85] md:text-lg`}
        >
          {t('body')}
        </p>

        <p className={`${body} label-caps mt-10 text-ink-soft/75`}>{t('closing')}</p>
      </div>
    </section>
  );
}

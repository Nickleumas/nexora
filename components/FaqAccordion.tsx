'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { bodyFont, headlineFont } from '@/lib/typography';

const KEYS = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight'
] as const;

/**
 * Editorial FAQ accordion — one open at a time, hairline separators, no
 * bracketed-icon chrome. Uses native <button>/aria-expanded so it stays
 * keyboard-navigable and semantic. The corresponding FAQPage JSON-LD lives
 * on the page wrapper. Each answer may be a single string or an array of
 * paragraphs.
 */
export default function FaqAccordion() {
  const t = useTranslations('faq.items');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);
  const [open, setOpen] = useState<string | null>('one');

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-28 lg:px-10">
        <ul className="divide-y divide-silver/50">
          {KEYS.map((key) => {
            const isOpen = open === key;
            const qId = `faq-q-${key}`;
            const aId = `faq-a-${key}`;
            const answerRaw = t.raw(`${key}.a`);
            const answer = Array.isArray(answerRaw) ? answerRaw : [answerRaw];
            return (
              <li key={key}>
                <h3 id={qId}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={aId}
                    onClick={() => setOpen(isOpen ? null : key)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-start md:py-7"
                  >
                    <span
                      className={`${headline} text-xl leading-[1.3] text-ink md:text-2xl`}
                    >
                      {t(`${key}.q`)}
                    </span>
                    <span
                      aria-hidden="true"
                      className={[
                        'mt-2 flex-none text-2xl text-taupe transition-transform duration-300',
                        isOpen ? 'rotate-45' : 'rotate-0'
                      ].join(' ')}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={aId}
                  role="region"
                  aria-labelledby={qId}
                  hidden={!isOpen}
                  className="pb-7"
                >
                  {answer.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`${body} max-w-2xl text-[15px] leading-[1.8] text-ink-soft/90 md:text-base ${
                        i > 0 ? 'mt-4' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

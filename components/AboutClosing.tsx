'use client';

import { useTranslations } from 'next-intl';

export default function AboutClosing() {
  const t = useTranslations('about.closingNote');
  const paragraphs = t.raw('body') as string[];

  return (
    <section className="bg-sand text-ink">
      <div className="mx-auto max-w-prose-tight px-6 py-20 text-center md:py-28">
        <div className="space-y-5">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={`italic-serif text-ink text-[22px] leading-[1.55] md:text-2xl lg:text-[26px]`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

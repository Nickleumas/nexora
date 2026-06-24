'use client';

import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS, whatsappUrl } from '@/lib/placeholders';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

/**
 * Three-column grid of primary contact methods — Calendly (primary),
 * WhatsApp, email. Each card is a quiet card on the bone surface with a
 * trailing pill arrow. The grid collapses to a single column on narrow
 * screens.
 */
export default function ContactMethods() {
  const t = useTranslations('contact.methods');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const cards = [
    {
      key: 'schedule',
      href: PLACEHOLDERS.calendlyUrl,
      external: true,
      title: t('items.schedule.title'),
      body: t('items.schedule.body'),
      cta: t('items.schedule.cta')
    },
    {
      key: 'whatsapp',
      href: whatsappUrl(),
      external: true,
      title: t('items.whatsapp.title'),
      body: t('items.whatsapp.body'),
      cta: t('items.whatsapp.cta')
    },
    {
      key: 'email',
      href: `mailto:${PLACEHOLDERS.contactEmail}`,
      external: false,
      title: t('items.email.title'),
      body: t('items.email.body'),
      cta: t('items.email.cta')
    }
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
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe" />
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
          {cards.map((card) => (
            <a
              key={card.key}
              href={card.href}
              {...(card.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group flex h-full flex-col justify-between rounded-lg border border-silver/60 bg-sand/40 p-8 transition-colors hover:border-taupe hover:bg-sand"
            >
              <div>
                <p className={`${headline} text-xl text-ink md:text-2xl`}>
                  {card.title}
                </p>
                <p
                  className={`${body} mt-4 text-[15px] leading-[1.7] text-ink-soft/90`}
                >
                  {card.body}
                </p>
              </div>
              <p
                className={`${body} label-caps pill-arrow mt-8 inline-flex items-center text-clay group-hover:text-ink`}
              >
                <span>{card.cta}</span>
                <Arrow />
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

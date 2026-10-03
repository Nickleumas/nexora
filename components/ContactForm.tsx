'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { buildMailto } from '@/lib/mailto';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

type Status = 'idle' | 'success' | 'error';

/**
 * Contact form.
 *
 * TEMPORARY: no webhook is connected (the n8n workflow is being rebuilt —
 * see lib/placeholders.ts). Submitting opens the visitor's email client with
 * the message pre-filled via `mailto:`, rather than posting anywhere. Swap
 * this back to a fetch() POST once a webhook URL is available again.
 */
export default function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const to = PLACEHOLDERS.contactEmail?.trim();
    if (!to) {
      setStatus('error');
      return;
    }
    const lines = [
      `${t('fields.name')}: ${name}`,
      `${t('fields.email')}: ${email}`,
      `${t('fields.phone')}: ${phone}`,
      '',
      `${t('fields.message')}:`,
      message
    ];
    window.location.href = buildMailto(to, t('subjectLine'), lines.join('\n'));
    setStatus('success');
  };

  const inputClass = `${body} w-full border-0 border-b border-silver/70 bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-ink-soft/40 focus:border-clay focus:outline-none focus:ring-0 disabled:opacity-60`;

  return (
    <section id="contact-form" className="bg-bone text-ink scroll-mt-24">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28 lg:px-10">
        <div className="text-center">
          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-[44px]`}
          >
            {t('heading')}
          </h2>
          <p className={`italic-serif mt-4 text-lg text-ink-soft md:text-xl`}>
            {t('italic')}
          </p>
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe/40" />
        </div>

        <form onSubmit={handleSubmit} className="mt-14 space-y-8">
          <div>
            <label
              htmlFor="contact-name"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.name')}
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.email')}
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.phone')}
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.message')}
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('fields.messagePlaceholder')}
              className={`${inputClass} mt-1 resize-none`}
            />
          </div>

          <div className="flex flex-col items-start gap-5 pt-4">
            <button
              type="submit"
              className={`${body} label-caps pill-arrow rounded-sharp inline-flex items-center border border-ink bg-ink px-8 py-3.5 text-bone transition-colors hover:border-clay hover:bg-clay disabled:pointer-events-none disabled:opacity-60`}
            >
              <span>{t('submit')}</span>
              <Arrow />
            </button>

            {status === 'success' ? (
              <p className={`${body} text-sm text-clay`} role="status">
                {t('success')}
              </p>
            ) : status === 'error' ? (
              <p className={`${body} text-sm text-clay`} role="alert">
                {t('error')}
              </p>
            ) : (
              <p className={`${body} text-xs italic text-ink-soft/60`}>
                {t('note')}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

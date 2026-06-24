'use client';

import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS, whatsappUrl } from '@/lib/placeholders';

/**
 * Floating WhatsApp affordance. Mirrors side in RTL so it sits bottom-right
 * visually regardless of writing direction.
 *
 * Uses the warm ink base → clay on hover to match the palette rather than
 * defaulting to WhatsApp's brand green (which would break the design system).
 */
export default function FloatingWhatsApp() {
  const t = useTranslations('whatsapp');
  const locale = useLocale();
  const isHe = locale === 'he';

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('aria')}
      className={[
        'fixed bottom-6 z-40 inline-flex h-12 w-12 items-center justify-center',
        'rounded-full border border-taupe/40 bg-ink text-bone shadow-sm',
        'transition-colors hover:border-clay hover:bg-clay hover:text-bone',
        isHe ? 'left-6' : 'right-6'
      ].join(' ')}
      data-whatsapp-number={PLACEHOLDERS.whatsappNumber}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.87 11.87 0 0012.04 0C5.48 0 .15 5.33.15 11.89c0 2.09.55 4.13 1.6 5.93L0 24l6.33-1.66a11.86 11.86 0 005.7 1.45h.01c6.56 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.41-8.42zM12.04 21.3h-.01a9.4 9.4 0 01-4.79-1.31l-.34-.2-3.76.98 1-3.66-.22-.37a9.38 9.38 0 01-1.44-5c0-5.18 4.22-9.4 9.4-9.4 2.51 0 4.87.98 6.65 2.75a9.35 9.35 0 012.75 6.65c0 5.18-4.22 9.4-9.41 9.4zm5.36-7.04c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.75.96-.92 1.16-.17.2-.34.22-.63.07-.29-.15-1.24-.46-2.36-1.46a8.93 8.93 0 01-1.64-2.05c-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.18-.24-.58-.48-.5-.66-.51l-.56-.01c-.2 0-.51.07-.78.37-.27.29-1.03 1-1.03 2.45 0 1.44 1.05 2.83 1.2 3.03.15.2 2.06 3.15 5 4.42.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.11.56-.08 1.74-.71 1.99-1.39.25-.68.25-1.26.17-1.39-.07-.14-.26-.21-.55-.36z" />
      </svg>
      <span className="sr-only">{t('aria')}</span>
    </a>
  );
}

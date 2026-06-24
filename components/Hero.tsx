'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

/**
 * Full-bleed hero with bottom-anchored type. A soft top gradient ensures the
 * navbar reads over bright portions of the image; a stronger bottom gradient
 * carries the text block.
 */
export default function Hero() {
  const t = useTranslations('hero');
  const tAria = useTranslations('aria');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  return (
    <section
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
      aria-label={tAria('hero')}
    >
      {/* Background video. Autoplays muted + looping; object-cover fills the hero and
          center-crops the portrait source on wide screens. heroImage is the poster/fallback
          shown while it loads or if playback is unavailable. */}
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        poster={PLACEHOLDERS.heroImage}
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover blur-[3px]"
      >
        <source src={PLACEHOLDERS.heroVideo} type="video/mp4" />
      </video>

      {/* Uniform dark overlay — deepens the whole hero so the type holds against the video.
          Sits above the video but below the gradients and content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-ink/40"
      />

      {/* Top gradient — darkens the top 20% just enough for navbar legibility. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/45 to-transparent"
      />

      {/* Bottom gradient — carries the text block. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-ink/75 via-ink/35 to-transparent"
      />

      {/* Bottom-anchored content */}
      <div className="relative flex min-h-[100svh] w-full items-end">
        <div className="mx-auto w-full max-w-5xl px-6 pb-16 text-center md:pb-24 lg:px-10 lg:pb-28">
          <p className={`${body} label-caps text-taupe mb-5 md:mb-6`}>{t('eyebrow')}</p>

          <h1
            className={`${headline} mx-auto text-bone leading-[1.02] tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-[84px] max-w-5xl`}
          >
            {t('headline')}
          </h1>

          <p
            className={`italic-serif mx-auto mt-6 max-w-2xl text-lg md:text-xl lg:text-2xl text-bone/90`}
          >
            {t('italic')}
          </p>

          <p className={`${body} mx-auto mt-4 max-w-xl text-sm md:text-base text-bone/70`}>
            {t('subheadline')}
          </p>

          <div
            className={`${body} mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 md:mt-10`}
          >
            <Link
              href={`/${locale}/contact#contact-form`}
              className="label-caps pill-arrow inline-flex min-w-[240px] items-center justify-center rounded-sharp bg-ink px-8 py-3.5 text-bone border border-bone transition-colors hover:bg-clay hover:border-clay"
            >
              <span>{t('primaryCta')}</span>
              <Arrow />
            </Link>
            <a
              href="#value"
              className="label-caps pill-arrow inline-flex min-w-[200px] items-center justify-center rounded-sharp border border-bone/60 px-8 py-3.5 text-bone transition-colors hover:border-bone hover:bg-bone/10"
            >
              <span>{t('secondaryCta')}</span>
              <Arrow />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#value"
        aria-label={t('scrollIndicator')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-bone/70 transition-colors hover:text-bone"
      >
        <span className="sr-only">{t('scrollIndicator')}</span>
        <svg
          width="18"
          height="28"
          viewBox="0 0 18 28"
          fill="none"
          aria-hidden="true"
          className="animate-[scrollHint_2.2s_ease-in-out_infinite]"
        >
          <rect x="0.5" y="0.5" width="17" height="27" rx="8.5" stroke="currentColor" />
          <circle cx="9" cy="8" r="1.6" fill="currentColor" />
        </svg>
      </a>

      <style jsx>{`
        @keyframes scrollHint {
          0%,
          100% {
            transform: translateY(0);
            opacity: 0.9;
          }
          50% {
            transform: translateY(6px);
            opacity: 0.4;
          }
        }
      `}</style>
    </section>
  );
}

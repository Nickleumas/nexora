'use client';

import { useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';

/**
 * Video-only hero. The background video carries the NEXORA branding; no text or
 * buttons overlay it. The source is portrait, so object-cover fills the full
 * hero width edge-to-edge, and object-top anchors the crop to the top so the
 * NEXORA logo and "PRIVATE ACCESS, GLOBAL OPPORTUNITIES" tagline near the top
 * of the frame stay visible (the bottom is cropped instead).
 *
 * The headline, tagline, paragraph, and CTAs that used to overlay the hero now
 * live in <HeroIntro>, the section immediately below.
 */
export default function Hero() {
  const tAria = useTranslations('aria');

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
      aria-label={tAria('hero')}
    >
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        poster={PLACEHOLDERS.heroImage}
        className="absolute inset-0 h-full w-full object-cover object-top"
      >
        <source src={PLACEHOLDERS.heroVideo} type="video/mp4" />
      </video>
    </section>
  );
}

/**
 * Centralized placeholder values for Phase 1.
 *
 * Every value here is a TEMP placeholder to be confirmed or replaced by the
 * client before launch. Keep this file as the single source of truth so the
 * swap is one edit per value rather than a grep across the codebase.
 *
 * The interim images are hand-built SVG compositions — warm golden-hour
 * Jerusalem silhouette for the hero and a warm-stone arched villa opening for
 * the editorial section. Once the client supplies real photography, drop the
 * files in `/public` and swap the paths below.
 */

export const PLACEHOLDERS = {
  /**
   * Hero background. Swap for the client's Jerusalem photo when available.
   * Interim is a luxury-grade SVG: warm sky, depth-layered city, dome of the
   * rock silhouette, olive branches.
   */
  heroImage: '/hero.webp',

  /**
   * Hero background video. Plays muted/looping behind the hero copy, with
   * `heroImage` as the poster/fallback. Source is portrait (2488×3332), so it
   * is center-cropped via object-cover on wide screens. Swap for the client's
   * final footage when supplied.
   */
  heroVideo: '/intro.mp4',

  /**
   * Editorial split section imagery. Swap for an interior, architectural
   * detail, or property photo. Interim SVG is a warm arched villa opening
   * with a Mediterranean landscape beyond.
   */
  editorialImage: '/coastline.jpg',

  /** TBD by client before launch. */
  calendlyUrl: 'https://calendly.com/your-handle/consultation',

  /**
   * TBD by client before launch. Current value is the legacy
   * `shaked.realestate.tlv` WhatsApp line and may be replaced
   * once the Miami/Israel brand pivot finalizes a unified contact.
   */
  whatsappNumber: '972542985933',
  whatsappDisplay: '+972 54 298 5933',

  /**
   * TBD by client before launch. Same caveat as `whatsappNumber`:
   * may swap to a NEXORA-branded address once finalized.
   */
  contactEmail: 'shaked.realestate.tlv@gmail.com',

  /** Production URL, used in sitemap and OG metadata. Set at deploy time. */
  siteUrl: 'https://nexoraco.org',

  /**
   * n8n webhook (Railway-hosted) that receives every form submission on the
   * site — both the Contact form and the pre-call Intake form POST here.
   * Each payload's `source` field (see ContactForm.tsx / IntakeForm.tsx)
   * tells the n8n workflow which form it came from.
   *
   * TEMPORARY: pointed at the `/webhook-test/` endpoint while the n8n
   * workflow is being built. n8n test webhooks only fire while "Listen for
   * test event" is active in the n8n editor, and typically stop after one
   * call — fine for build/dev, NOT fit for live visitor traffic. Swap back
   * to `/webhook/form-submitted` (the always-on production path) before
   * relying on this for real submissions. Also note: both the production
   * and test webhook on this Railway host currently fail from the browser
   * with a CORS error (no `Access-Control-Allow-Origin` header) — that
   * needs fixing in the n8n webhook node regardless of which path is used.
   */
  formWebhookUrl: 'https://primary-production-0b912.up.railway.app/webhook-test/form-submitted'
} as const;

export const whatsappUrl = (message?: string): string => {
  const base = `https://wa.me/${PLACEHOLDERS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

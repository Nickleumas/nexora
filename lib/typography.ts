/**
 * Tiny helpers to pick the right font class given the active locale.
 * Keeps each component free of locale-switch logic.
 */

export type Locale = 'en' | 'he';

export const headlineFont = (locale: string): string =>
  locale === 'he' ? 'font-serif-he' : 'font-serif';

export const bodyFont = (locale: string): string =>
  locale === 'he' ? 'font-sans-he' : 'font-sans';

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { bodyFont } from '@/lib/typography';
import Arrow from './Arrow';

type NavLink = {
  key:
    | 'about'
    | 'services'
    | 'howItWorks'
    | 'partners'
    | 'faq'
    | 'contact'
    | 'intake';
  path: string;
};

const links: NavLink[] = [
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'howItWorks', path: '/how-it-works' },
  { key: 'partners', path: '/partners' },
  { key: 'faq', path: '/faq' },
  { key: 'contact', path: '/contact' },
  { key: 'intake', path: '/intake' }
];

export default function Navbar() {
  const t = useTranslations('nav');
  const tLocale = useTranslations('locale');
  const tAria = useTranslations('aria');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pathWithoutLocale = pathname.replace(/^\/(en|he)(?=\/|$)/, '') || '/';
  const enHref = `/en${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;
  const heHref = `/he${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;

  const body = bodyFont(locale);

  // The home page has a full-bleed dark hero behind the navbar, so at the top
  // we render transparent over it. Every Phase 2 page sits on cream at the
  // top, so on those pages we render in the scrolled style immediately.
  const isHome = pathWithoutLocale === '/';
  const showTopStyle = isHome && !scrolled;

  const topClass = 'bg-transparent border-b border-transparent text-bone';
  const scrolledClass =
    'bg-bone/60 backdrop-blur-xl border-b border-silver/50 text-ink';

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-300',
        showTopStyle ? topClass : scrolledClass
      ].join(' ')}
    >
      <nav
        className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10"
        aria-label={tAria('primaryNav')}
        dir="ltr"
      >
        <Link
          href={`/${locale}`}
          className="inline-flex items-center hover:opacity-90"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Nexora" className="h-16 w-auto rounded-sharp border border-silver/60 md:h-20" />
        </Link>

        <div
          className="hidden items-center gap-8 lg:flex"
          dir={locale === 'he' ? 'rtl' : 'ltr'}
        >
          <ul
            className={`${body} flex items-center gap-7 text-[12px] uppercase tracking-[0.16em] ${
              showTopStyle ? 'text-bone/85' : 'text-ink/75'
            }`}
          >
            {links.map((l) => {
              const href = `/${locale}${l.path}`;
              const isCurrent = pathWithoutLocale === l.path;
              return (
                <li key={l.key}>
                  <Link
                    href={href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={[
                      'transition-colors underline-offset-[6px]',
                      isCurrent
                        ? showTopStyle
                          ? 'text-bone underline decoration-1 decoration-taupe'
                          : 'text-clay underline decoration-1 decoration-clay'
                        : showTopStyle
                          ? 'hover:text-bone'
                          : 'hover:text-ink'
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {t(l.key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={`${body} flex items-center gap-2 text-xs ${
              showTopStyle ? 'text-bone/80' : 'text-ink/70'
            }`}
            aria-label={tLocale('switchTo')}
          >
            <Link
              href={enHref}
              className={
                locale === 'en' ? (showTopStyle ? 'text-bone' : 'text-ink') : ''
              }
              aria-current={locale === 'en' ? 'true' : undefined}
            >
              EN
            </Link>
            <span
              className={showTopStyle ? 'text-bone/50' : 'text-taupe'}
              aria-hidden="true"
            >
              /
            </span>
            <Link
              href={heHref}
              className={
                locale === 'he' ? (showTopStyle ? 'text-bone' : 'text-ink') : ''
              }
              aria-current={locale === 'he' ? 'true' : undefined}
            >
              עב
            </Link>
          </div>

          <Link
            href={`/${locale}/contact#contact-form`}
            className={`${body} label-caps pill-arrow rounded-sharp border border-ink bg-ink px-5 py-2 text-bone transition-colors hover:border-clay hover:bg-clay`}
          >
            <span>{t('consultation')}</span>
            <Arrow />
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <div
            className={`${body} flex items-center gap-2 text-xs ${
              showTopStyle ? 'text-bone/80' : 'text-ink/70'
            }`}
            aria-label={tLocale('switchTo')}
          >
            <Link
              href={enHref}
              className={
                locale === 'en' ? (showTopStyle ? 'text-bone' : 'text-ink') : ''
              }
              aria-current={locale === 'en' ? 'true' : undefined}
            >
              {tLocale('en')}
            </Link>
            <span
              className={showTopStyle ? 'text-bone/50' : 'text-taupe'}
              aria-hidden="true"
            >
              /
            </span>
            <Link
              href={heHref}
              className={
                locale === 'he' ? (showTopStyle ? 'text-bone' : 'text-ink') : ''
              }
              aria-current={locale === 'he' ? 'true' : undefined}
            >
              {tLocale('he')}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t('closeMenu') : t('menuLabel')}
            className="inline-flex h-10 w-10 items-center justify-center"
          >
            <span className="sr-only">
              {mobileOpen ? t('closeMenu') : t('menuLabel')}
            </span>
            <svg
              width="22"
              height="14"
              viewBox="0 0 22 14"
              fill="none"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <>
                  <line
                    x1="1"
                    y1="1"
                    x2="21"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="21"
                    y1="1"
                    x2="1"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </>
              ) : (
                <>
                  <line
                    x1="0"
                    y1="1"
                    x2="22"
                    y2="1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="0"
                    y1="7"
                    x2="22"
                    y2="7"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="0"
                    y1="13"
                    x2="22"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-silver/40 bg-bone/98 text-ink backdrop-blur-md lg:hidden"
        >
          <div
            className="mx-auto max-w-7xl px-6 py-6"
            dir={locale === 'he' ? 'rtl' : 'ltr'}
          >
            <ul
              className={`${body} flex flex-col gap-5 text-base text-ink/85`}
            >
              {links.map((l) => {
                const href = `/${locale}${l.path}`;
                const isCurrent = pathWithoutLocale === l.path;
                return (
                  <li key={l.key}>
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`block ${isCurrent ? 'text-clay underline decoration-1 decoration-clay underline-offset-[6px]' : ''}`}
                    >
                      {t(l.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-silver/40 pt-6">
              <div
                className={`${body} flex items-center gap-2 text-sm text-ink/70`}
              >
                <Link
                  href={enHref}
                  onClick={() => setMobileOpen(false)}
                  className={locale === 'en' ? 'text-ink' : ''}
                >
                  EN
                </Link>
                <span className="text-taupe" aria-hidden="true">
                  /
                </span>
                <Link
                  href={heHref}
                  onClick={() => setMobileOpen(false)}
                  className={locale === 'he' ? 'text-ink' : ''}
                >
                  עב
                </Link>
              </div>
              <Link
                href={`/${locale}/contact#contact-form`}
                onClick={() => setMobileOpen(false)}
                className={`${body} label-caps pill-arrow rounded-sharp border border-ink bg-ink px-4 py-2 text-bone`}
              >
                <span>{t('consultation')}</span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

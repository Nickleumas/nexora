'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { bodyFont } from '@/lib/typography';

type LinkKey = 'about' | 'services' | 'howItWorks' | 'partners' | 'faq' | 'contact';

const linkKeys: { key: LinkKey; path: string }[] = [
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'howItWorks', path: '/how-it-works' },
  { key: 'partners', path: '/partners' },
  { key: 'faq', path: '/faq' },
  { key: 'contact', path: '/contact' }
];

/**
 * Footer stays on ink — a quiet dark anchor at the very bottom of a light page.
 * It's the only significant dark area outside the small ink accents elsewhere,
 * which is what keeps the site feeling "private wealth management" rather than
 * uniformly bright.
 */
export default function Footer() {
  const t = useTranslations('footer');
  const tBrand = useTranslations('brand');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const body = bodyFont(locale);
  const pathname = usePathname();
  const pathWithoutLocale = pathname.replace(/^\/(en|he)(?=\/|$)/, '') || '/';

  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 pb-16 pt-20 md:grid-cols-3 md:gap-10 md:pb-20 md:pt-24">
          <div>
            <Link
              href={`/${locale}`}
              className="inline-flex items-center hover:opacity-90"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/footerlogo.jpg" alt="Nexora" className="h-20 w-auto rounded-sharp border border-silver/60 md:h-24" />
            </Link>
            <p className={`italic-serif mt-3 max-w-xs text-[15px] text-bone/70`}>
              {t('tagline')}
            </p>
          </div>

          <nav aria-label={t('nav')}>
            <p className={`${body} label-caps text-taupe`}>{t('linksHeading')}</p>
            <ul className={`${body} mt-5 space-y-3 text-sm text-bone/80`}>
              {linkKeys.map((l) => {
                const isCurrent = pathWithoutLocale === l.path;
                return (
                  <li key={l.key}>
                    <Link
                      href={`/${locale}${l.path}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={
                        isCurrent
                          ? 'text-taupe underline decoration-1 decoration-taupe underline-offset-[6px]'
                          : 'transition-colors hover:text-bone'
                      }
                    >
                      {tNav(l.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div>
            <p className={`${body} label-caps text-taupe`}>{t('contactHeading')}</p>
            <ul className={`${body} mt-5 space-y-3 text-sm text-bone/80`}>
              <li>
                <span className="text-bone/50">{t('emailLabel')}: </span>
                <a
                  href={`mailto:${PLACEHOLDERS.contactEmail}`}
                  className="transition-colors hover:text-bone"
                >
                  {t('email')}
                </a>
              </li>
              <li>
                <span className="text-bone/50">{t('whatsappLabel')}: </span>
                <a
                  href={`https://wa.me/${PLACEHOLDERS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-bone"
                >
                  {t('whatsappDisplay')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`${body} hairline-on-dark flex flex-col justify-between gap-3 border-t py-6 text-xs text-bone/45 sm:flex-row`}
        >
          <p>
            © {year} {tBrand('name')}. {t('rights')}
          </p>
          <p>{t('cities')}</p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale
} from 'next-intl/server';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import {
  Playfair_Display,
  Inter,
  Frank_Ruhl_Libre,
  Noto_Sans_Hebrew
} from 'next/font/google';
import { locales, type Locale } from '@/i18n/request';
import { PLACEHOLDERS } from '@/lib/placeholders';
import '../globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const frank = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-frank',
  display: 'swap'
});

const notoHebrew = Noto_Sans_Hebrew({
  subsets: ['hebrew', 'latin'],
  variable: '--font-noto-he',
  display: 'swap'
});

const SITE_URL = PLACEHOLDERS.siteUrl;

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');
  const path = locale === 'en' ? '/en' : '/he';

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${title}`
    },
    description,
    applicationName: title,
    authors: [{ name: 'NEXORA' }],
    keywords: [
      'Miami Israel relocation advisory',
      'Israel real estate Miami',
      'Aliyah relocation advisory',
      'investor visa Israel United States',
      'Jewish community advisory Miami Israel',
      'private global access advisory',
      'Wynwood South Florida real estate',
      'Tel Aviv real estate',
      'Jerusalem real estate'
    ],
    alternates: {
      canonical: path,
      languages: {
        en: '/en',
        he: '/he',
        'x-default': '/en'
      }
    },
    openGraph: {
      type: 'website',
      siteName: title,
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: locale === 'he' ? ['en_US'] : ['he_IL'],
      url: `${SITE_URL}${path}`,
      title,
      description,
      images: [
        {
          url: '/og-image.svg',
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.svg']
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', sizes: 'any' }
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180' }]
    },
    formatDetection: {
      email: false,
      telephone: false
    }
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) notFound();

  // Enable static rendering for this locale segment.
  setRequestLocale(locale);

  const messages = await getMessages();
  const dir = locale === 'he' ? 'rtl' : 'ltr';
  const bodyFont = locale === 'he' ? 'font-sans-he' : 'font-sans';

  // Schema.org structured data — RealEstateAgent / ProfessionalService.
  // Helps Google understand the firm's nature, service area, and contacts.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'NEXORA',
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/og-image.svg`,
    description:
      locale === 'he'
        ? 'ייעוץ פרטי מקצה לקצה: רילוקיישן, נדל״ן וגישה גלובלית בין מיאמי לישראל.'
        : 'A private A to Z advisory for relocation, real estate, and global access between Miami and Israel.',
    email: PLACEHOLDERS.contactEmail,
    telephone: `+${PLACEHOLDERS.whatsappNumber}`,
    areaServed: [
      { '@type': 'Country', name: 'Israel' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'City', name: 'Tel Aviv' },
      { '@type': 'City', name: 'Jerusalem' },
      { '@type': 'City', name: 'Miami' }
    ],
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Tel Aviv',
        addressCountry: 'IL'
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Jerusalem',
        addressCountry: 'IL'
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Miami',
        addressCountry: 'US'
      }
    ],
    sameAs: [] as string[]
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${playfair.variable} ${inter.variable} ${frank.variable} ${notoHebrew.variable}`}
    >
      <body className={`${bodyFont} bg-bone text-ink antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Script
          id="ld-json-realestate"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

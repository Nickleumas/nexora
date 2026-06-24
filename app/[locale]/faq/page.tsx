import Script from 'next/script';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import CTABlock from '@/components/CTABlock';
import FaqIntro from '@/components/FaqIntro';
import FaqAccordion from '@/components/FaqAccordion';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

const FAQ_KEYS = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve'
] as const;

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({ locale, pageKey: 'faq', path: '/faq' });
}

export default async function FaqPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'faq.items' });

  // FAQPage JSON-LD — enables rich-result FAQ snippets in search.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_KEYS.map((key) => ({
      '@type': 'Question',
      name: t(`${key}.q`),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(`${key}.a`)
      }
    }))
  };

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="faqHero" />
        <FaqIntro />
        <FaqAccordion />
        <CTABlock variant="bone" />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Script
        id="ld-json-faq"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

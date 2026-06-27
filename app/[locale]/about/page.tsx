import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import CTABlock from '@/components/CTABlock';
import AboutIntro from '@/components/AboutIntro';
import AboutPrincipal from '@/components/AboutPrincipal';
import AboutPrinciples from '@/components/AboutPrinciples';
import AboutClosing from '@/components/AboutClosing';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({ locale, pageKey: 'about', path: '/about' });
}

export default function AboutPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="aboutHero" />
        <AboutIntro />
        <AboutPrincipal />
        <AboutPrinciples />
        <AboutClosing />
        <CTABlock variant="bone" hideContact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

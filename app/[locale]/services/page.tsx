import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import CTABlock from '@/components/CTABlock';
import ServicesIntro from '@/components/ServicesIntro';
import ServiceLine from '@/components/ServiceLine';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({ locale, pageKey: 'services', path: '/services' });
}

export default function ServicesPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="servicesHero" />
        <ServicesIntro />
        <ServiceLine serviceKey="acquisition" variant="sand" />
        <ServiceLine serviceKey="sellSide" variant="bone" />
        <ServiceLine serviceKey="operational" variant="sand" />
        <CTABlock variant="bone" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

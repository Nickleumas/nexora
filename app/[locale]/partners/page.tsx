import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import CTABlock from '@/components/CTABlock';
import PartnersIntro from '@/components/PartnersIntro';
import PartnersCategories from '@/components/PartnersCategories';
import PartnersTrust from '@/components/PartnersTrust';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({ locale, pageKey: 'partners', path: '/partners' });
}

export default function PartnersPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="partnersHero" />
        <PartnersIntro />
        <PartnersCategories />
        <PartnersTrust />
        <CTABlock />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

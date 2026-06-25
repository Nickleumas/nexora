import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HeroIntro from '@/components/HeroIntro';
import TrustBar from '@/components/TrustBar';
import ValueProposition from '@/components/ValueProposition';
import EditorialSplit from '@/components/EditorialSplit';
import CTABlock from '@/components/CTABlock';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function HomePage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  // Enable static rendering for this page — required when calling
  // next-intl APIs (useTranslations, etc.) in Server Components.
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <HeroIntro />
        <TrustBar />
        <ValueProposition />
        <EditorialSplit />
        <CTABlock variant="bone" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

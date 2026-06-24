import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import CTABlock from '@/components/CTABlock';
import HowItWorksIntro from '@/components/HowItWorksIntro';
import HowItWorksSteps from '@/components/HowItWorksSteps';
import HowItWorksTimeline from '@/components/HowItWorksTimeline';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({
    locale,
    pageKey: 'howItWorks',
    path: '/how-it-works'
  });
}

export default function HowItWorksPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="howItWorksHero" />
        <HowItWorksIntro />
        <HowItWorksSteps />
        <HowItWorksTimeline />
        <CTABlock />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

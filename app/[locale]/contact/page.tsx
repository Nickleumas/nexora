import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import ContactMethods from '@/components/ContactMethods';
import ContactOffices from '@/components/ContactOffices';
import ContactForm from '@/components/ContactForm';
import { pageMetadata } from '@/lib/pageMetadata';
import type { Locale } from '@/i18n/request';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  return pageMetadata({ locale, pageKey: 'contact', path: '/contact' });
}

export default function ContactPage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="contactHero" />
        <ContactMethods />
        <ContactOffices />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

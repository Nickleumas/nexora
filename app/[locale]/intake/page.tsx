import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageHero from '@/components/PageHero';
import IntakeForm from '@/components/IntakeForm';
import { pageMetadata } from '@/lib/pageMetadata';
import type { CanonicalFields } from '@/lib/intakeSchema';
import type { Locale } from '@/i18n/request';
import en from '@/messages/en.json';

// English option labels, used in the submission payload whichever language
// the visitor used. Only the option maps are passed down — not the whole
// message tree.
const canonical: CanonicalFields = Object.fromEntries(
  Object.entries(en.intake.fields).map(([id, field]) => [
    id,
    { options: (field as { options?: Record<string, string> }).options }
  ])
);

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: Locale };
}) {
  const base = await pageMetadata({
    locale,
    pageKey: 'intake',
    path: '/intake'
  });
  // Pre-call questionnaire for people who already have a call booked — not a
  // public landing page, so keep it out of search results.
  return { ...base, robots: { index: false, follow: false } };
}

export default function IntakePage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHero namespace="intakeHero" />
        <section className="bg-bone text-ink">
          <div className="mx-auto max-w-3xl px-6 pb-24 md:pb-32 lg:px-10">
            <IntakeForm canonical={canonical} />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

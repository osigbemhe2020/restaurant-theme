import type { Metadata } from 'next';
import { Reveal } from '@/components/animate/reveal';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import ContactHero from '@/components/contact/ContactHero';
import ContactForm from '@/components/contact/ContactForm';
import ContactFaqSection from '@/components/contact/ContactFaqSection';
import VisitSection from '@/components/contact/VisitSection';
import { contactPageData } from '@/data/contact';
import '@/components/contact/contact.css';

export const metadata: Metadata = contactPageData.metadata;

export default function ContactPage() {
  return <div className="flex min-h-screen flex-col bg-background">
    <Header data={{ navigation: contactPageData.navigation }} />
    <main className="flex flex-1 flex-col">
      <Reveal className="w-full" distance={12}><ContactHero /></Reveal>
      <Reveal className="w-full" distance={16}><div className="contact-details"><VisitSection /><ContactForm /></div></Reveal>
      <Reveal className="w-full" distance={16}><ContactFaqSection /></Reveal>
    </main>
    <Footer />
  </div>;
}

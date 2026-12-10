
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import FeaturedMenuSection from '@/components/landing/FeaturedMenuSection';
import ServicesSection from '@/components/landing/ServicesSection';
import TrustSection from '@/components/landing/TrustSection';
import ConversionSection from '@/components/landing/ConversionSection';
import JournalSection from '@/components/landing/JournalSection';
import ContactSection from '@/components/landing/ContactSection';
import Footer from '@/components/landing/Footer';
import { Reveal } from '@/components/animate/reveal';

export default function Home() {
  return (
    <div className="app-page">
      <Header />
      <main className="app-main">
        <HeroSection />
        <Reveal className="app-reveal-full" distance={16}><AboutSection /></Reveal>
        <FeaturedMenuSection />
        <ServicesSection />
        <TrustSection />
        <Reveal className="app-reveal-full" distance={16}><ConversionSection /></Reveal>
        <JournalSection />
        <Reveal className="app-reveal-full" distance={16}><ContactSection /></Reveal>
      </main>
      <Footer />
    </div>
  );
}

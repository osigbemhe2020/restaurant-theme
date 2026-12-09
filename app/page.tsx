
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
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex flex-col flex-1">
        <HeroSection />
        <Reveal className="w-full" distance={16}><AboutSection /></Reveal>
        <FeaturedMenuSection />
        <ServicesSection />
        <TrustSection />
        <Reveal className="w-full" distance={16}><ConversionSection /></Reveal>
        <JournalSection />
        <Reveal className="w-full" distance={16}><ContactSection /></Reveal>
      </main>
      <Footer />
    </div>
  );
}

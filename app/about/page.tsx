import { Reveal } from '@/components/animate/reveal';
import type { Metadata } from 'next';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import AboutHeroSection from '@/components/about/AboutHeroSection';
import BeginningsSection from '@/components/about/BeginningsSection';
import PhilosophySection from '@/components/about/PhilosophySection';
import TeamSection from '@/components/about/TeamSection';
import CateringSection from '@/components/about/CateringSection';
import { aboutData } from '@/data/about';

export const metadata: Metadata = {
  title: aboutData.metadata.title,
  description: aboutData.metadata.description,
};

export default function AboutPage() {
  return (
    <div className="app-route-page">
      <Header data={aboutData.header} />
      <main className="app-route-main">
<Reveal className="app-reveal-full" distance={16}><AboutHeroSection data={aboutData.introduction} /></Reveal>
<Reveal className="app-reveal-full" distance={16}><BeginningsSection data={aboutData.beginnings} /></Reveal>
<Reveal className="app-reveal-full" distance={16}><PhilosophySection data={aboutData.philosophy} /></Reveal>
        <TeamSection data={aboutData.team} />
<Reveal className="app-reveal-full" distance={16}><CateringSection data={aboutData.catering} /></Reveal>
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

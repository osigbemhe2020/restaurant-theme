import { Reveal } from '@/components/animate/reveal';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import GalleryHeroSection from '@/components/gallery/GalleryHeroSection';
import GalleryCollectionSection from '@/components/gallery/GalleryCollectionSection';
import GalleryConversionSection from '@/components/gallery/GalleryConversionSection';
import { galleryData } from '@/data/gallery';
import { aboutData } from '@/data/about';

export default function GalleryPage() {
  return (
    <div className="app-route-page">
      <Header data={galleryData.header} />
      <main className="app-route-main">
<Reveal className="app-reveal-full" distance={16}><GalleryHeroSection hero={galleryData.hero} /></Reveal>
        <GalleryCollectionSection />
<Reveal className="app-reveal-full" distance={16}><GalleryConversionSection conversion={galleryData.conversion} /></Reveal>
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

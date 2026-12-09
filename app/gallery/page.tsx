import { Reveal } from '@/components/animate/reveal';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import GalleryHeroSection from '@/components/gallery/GalleryHeroSection';
import GalleryCollectionSection from '@/components/gallery/GalleryCollectionSection';
import GalleryConversionSection from '@/components/gallery/GalleryConversionSection';
import { galleryData } from '@/data/gallery';
import { aboutData } from '@/data/about';
import '@/components/gallery/gallery.css';

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header data={galleryData.header} />
      <main className="flex flex-col flex-1">
<Reveal className="w-full" distance={16}><GalleryHeroSection hero={galleryData.hero} /></Reveal>
        <GalleryCollectionSection />
<Reveal className="w-full" distance={16}><GalleryConversionSection conversion={galleryData.conversion} /></Reveal>
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

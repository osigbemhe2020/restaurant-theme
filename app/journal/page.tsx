import { Reveal } from '@/components/animate/reveal';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import BlogHeroSection from '@/components/blog/BlogHeroSection';
import FeaturedPostSection from '@/components/blog/FeaturedPostSection';
import JournalArchiveSection from '@/components/blog/JournalArchiveSection';
import NewsletterSection from '@/components/blog/NewsletterSection';
import { blogData } from '@/data/blog';
import { aboutData } from '@/data/about';

export default function BlogPage() {
  return (
    <div className="app-route-page">
      <Header data={blogData.header} />
      <main className="app-route-main">
<Reveal className="app-reveal-full" distance={16}><BlogHeroSection hero={blogData.hero} /></Reveal>
<Reveal className="app-reveal-full" distance={16}><FeaturedPostSection /></Reveal>
        <JournalArchiveSection />
<Reveal className="app-reveal-full" distance={16}><NewsletterSection newsletter={blogData.newsletter} /></Reveal>
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

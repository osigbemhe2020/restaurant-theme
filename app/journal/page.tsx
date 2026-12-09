import { Reveal } from '@/components/animate/reveal';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import BlogHeroSection from '@/components/blog/BlogHeroSection';
import FeaturedPostSection from '@/components/blog/FeaturedPostSection';
import JournalArchiveSection from '@/components/blog/JournalArchiveSection';
import NewsletterSection from '@/components/blog/NewsletterSection';
import { blogData } from '@/data/blog';
import { aboutData } from '@/data/about';
import '@/components/blog/blog.css';

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header data={blogData.header} />
      <main className="flex flex-col flex-1">
<Reveal className="w-full" distance={16}><BlogHeroSection hero={blogData.hero} /></Reveal>
<Reveal className="w-full" distance={16}><FeaturedPostSection /></Reveal>
        <JournalArchiveSection />
<Reveal className="w-full" distance={16}><NewsletterSection newsletter={blogData.newsletter} /></Reveal>
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

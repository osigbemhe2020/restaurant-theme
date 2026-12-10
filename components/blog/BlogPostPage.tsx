import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { blogData } from '@/data/blog';
import { aboutData } from '@/data/about';
import type { BlogPost } from '@/data/blog';
import BlogPostHero from './BlogPostHero';
import BlogPostArticle from './BlogPostArticle';
import BlogRelatedStories from './BlogRelatedStories';
import BlogNextMeal from './BlogNextMeal';
import { Reveal } from '@/components/animate/reveal';

export default function BlogPostPage({ post }: { post: BlogPost }) {
  return <div className="app-route-page">
    <Header data={blogData.header} />
    <main className="app-route-main">
      <Reveal className="app-reveal-full" distance={12}><BlogPostHero post={post} /></Reveal>
      <Reveal className="app-reveal-full" distance={16}><BlogPostArticle post={post} /></Reveal>
      <BlogRelatedStories currentPost={post} />
      <Reveal className="app-reveal-full" distance={16}><BlogNextMeal /></Reveal>
    </main>
    <Footer data={aboutData.footer} />
  </div>;
}

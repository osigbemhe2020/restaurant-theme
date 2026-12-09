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
  return <div className="flex min-h-screen flex-col bg-background">
    <Header data={blogData.header} />
    <main className="flex flex-1 flex-col">
      <Reveal className="w-full" distance={12}><BlogPostHero post={post} /></Reveal>
      <Reveal className="w-full" distance={16}><BlogPostArticle post={post} /></Reveal>
      <BlogRelatedStories currentPost={post} />
      <Reveal className="w-full" distance={16}><BlogNextMeal /></Reveal>
    </main>
    <Footer data={aboutData.footer} />
  </div>;
}

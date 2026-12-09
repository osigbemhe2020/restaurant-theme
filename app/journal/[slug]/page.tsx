import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import BlogCategoryIntro from '@/components/blog/BlogCategoryIntro';
import BlogCategoryPosts from '@/components/blog/BlogCategoryPosts';
import ExploreCategories from '@/components/blog/ExploreCategories';
import BlogPostPage from '@/components/blog/BlogPostPage';
import { blogCategories, blogData, blogPosts } from '@/data/blog';
import { aboutData } from '@/data/about';
import '@/components/blog/blog.css';
import '@/components/blog/blog-post.css';

interface BlogSlugPageProps { params: Promise<{ slug: string }>; }

export function generateStaticParams() {
  return [...blogCategories.map(({ id }) => id), ...blogPosts.map(({ slug }) => slug)]
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  const category = blogCategories.find((item) => item.id === slug);
  if (post) return { title: `${post.title} | ${blogData.brandName}`, description: post.excerpt, alternates: { canonical: `/journal/${post.slug}` } };
  if (category) return { title: `${category.label} | ${blogData.brandName}`, description: 'Stories, recipes, and inspiration from our kitchen.' };
  return { title: blogData.metadata.title, description: blogData.metadata.description };
}

export default async function BlogSlugPage({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const category = blogCategories.find((item) => item.id === slug);
  if (category) {
    const posts = blogPosts.filter((post) => post.category === category.label);
    return <div className="flex min-h-screen flex-col bg-background">
      <Header data={blogData.header} />
      <main className="flex flex-1 flex-col">
        <BlogCategoryIntro category={category} />
        <BlogCategoryPosts category={category} posts={posts} />
        <ExploreCategories currentCategory={category.id} />
      </main>
      <Footer data={aboutData.footer} />
    </div>;
  }
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}

import { notFound, redirect } from 'next/navigation';
import { blogCategories, blogPosts } from '@/data/blog';

interface LegacyBlogSlugPageProps { params: Promise<{ slug: string }>; }

export function generateStaticParams() {
  return [...blogCategories.map(({ id }) => id), ...blogPosts.flatMap(({ id, slug }) => [id, slug])].map((slug) => ({ slug }));
}

export default async function LegacyBlogSlugPage({ params }: LegacyBlogSlugPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.id === slug || item.slug === slug);
  if (post) redirect(`/journal/${post.slug}`);
  const category = blogCategories.find((item) => item.id === slug);
  if (category) redirect(`/journal/${category.id}`);
  notFound();
}

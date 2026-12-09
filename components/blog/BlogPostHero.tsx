import Image from 'next/image';
import type { BlogPost } from '@/data/blog';
import { jollofArticle } from '@/data/blog-article';

export default function BlogPostHero({ post }: { post: BlogPost }) {
  return <header className="blog-post-hero">
    <nav aria-label="Breadcrumb" className="blog-breadcrumb">Journal / {post.category} / {post.title}</nav>
    <p className="blog-post-eyebrow">{post.category}{post.readTime ? ` · ${post.readTime}` : ''}</p>
    <h1>{post.title}</h1>
    <p className="blog-post-excerpt">{post.excerpt}</p>
    <p className="blog-post-byline">By {post.author} · {post.date}</p>
    <figure className="blog-post-cover">
      <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 767px) 100vw, 1200px" />
      {post.id === 'jollof-story' && <figcaption>{jollofArticle.caption}</figcaption>}
    </figure>
  </header>;
}

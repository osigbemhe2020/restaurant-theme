import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';

export default function FeaturedPostSection() {
  const featuredPost = blogPosts.find((post) => post.featured) || blogPosts[0];

  return (
    <section className="featured-post">
      <div className="featured-article">
        <div className="featured-image">
          <Image
            src={featuredPost.image}
            alt={featuredPost.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 660px"
            className="site-image-cover"
          />
        </div>
        <div className="featured-copy">
          <p className="featured-eyebrow">{featuredPost.category}</p>
          <h2 className="featured-heading">{featuredPost.title}</h2>
          <p className="featured-description">{featuredPost.excerpt}</p>
          <p className="featured-meta">
            {featuredPost.author} • {featuredPost.date}
          </p>
          <Link href={`/journal/${featuredPost.slug}`} className="featured-action">
            Read article →
          </Link>
        </div>
      </div>
    </section>
  );
}

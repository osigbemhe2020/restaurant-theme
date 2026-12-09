import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/data/blog';
import { HOVER } from '@/components/animate/motion';
import { Reveal } from '@/components/animate/reveal';

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Reveal className="w-full" distance={14}>
    <article className={`blog-post-card group`}>

      <div className="post-image group">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
          className={`object-cover ${HOVER.imageZoom}`}
        />
      </div>
      <p className="post-eyebrow">{post.category}</p>
      <h3 className="post-heading">{post.title}</h3>
      <p className="post-description">{post.excerpt}</p>
      <p className="post-meta">
        {post.author} • {post.date}
      </p>
      <Link href={`/journal/${post.slug}`} className="post-link">
        Read article →
      </Link>
    </article>
    </Reveal>
  );
}

import Image from 'next/image';
import { landingData } from '@/data/landing.data';
import { HOVER } from '@/components/animate/motion';
import { RevealGroup, RevealItem } from '@/components/animate/reveal';

type Post = typeof landingData.journal.posts[number];

export default function JournalSection() {
  return (
    <section className="landing-journal">
      <JournalHeading />
      <JournalGrid />
    </section>
  );
}

function JournalHeading() {
  return (
    <div className="landing-section-heading">
      <div className="landing-section-heading-block">
        <p className="landing-eyebrow">{landingData.journal.eyebrow}</p>
        <h2 className="landing-heading-md">
          {landingData.journal.heading}
        </h2>
      </div>
      <button className="landing-button-secondary">
        {landingData.journal.action}
      </button>
    </div>
  );
}

function JournalGrid() {
  return (
    <RevealGroup className="landing-journal-grid" gap={0.08}>
      {landingData.journal.posts.map((post) => (
        <RevealItem key={post.id} className="h-full" distance={14}>
          <PostCard post={post} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className={`landing-post-card group`}>
      <div className="landing-post-image">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className={`object-cover ${HOVER.imageZoom}`}
        />
      </div>
      <p className="landing-eyebrow">
        {post.category}
      </p>
      <h3 className="landing-heading-sm min-h-[72px]">
        {post.title}
      </h3>
      <p className="landing-body-small min-h-[66px]">
        {post.description}
      </p>
      <p className="landing-post-meta">
        {post.author} • {post.date}
      </p>
      <button className="text-primary text-base leading-7">
        {landingData.journal.readAction}
      </button>
    </article>
  );
}

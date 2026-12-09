import Link from 'next/link';
import type { BlogPost } from '@/data/blog';
import { jollofArticle } from '@/data/blog-article';
import BlogStoryTools from './BlogStoryTools';

const sections = jollofArticle.sections;

export default function BlogPostArticle({ post }: { post: BlogPost }) {
  const isFeaturedStory = post.id === 'jollof-story';
  return <section className="blog-post-reading">
    {isFeaturedStory && <aside className="blog-story-sidebar"><Contents /><BlogStoryTools /></aside>}
    <article className="blog-story-content">
      {isFeaturedStory && <div className="blog-story-mobile-tools"><Contents /><BlogStoryTools /></div>}
      <p className="blog-story-intro">{isFeaturedStory ? jollofArticle.introduction : post.excerpt}</p>
      {isFeaturedStory ? sections.map((section) => <section className="blog-story-section" id={section.id} key={section.id}>
        <h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {'quote' in section && section.quote && <blockquote>{section.quote}</blockquote>}
      </section>) : <p className="blog-story-placeholder">The full story is coming soon. In the meantime, explore more notes from our table.</p>}
      {isFeaturedStory && <><div className="blog-story-tags">{jollofArticle.tags.map((tag, index) => <span className={index === 0 ? 'blog-story-tag blog-story-tag-active' : 'blog-story-tag'} key={tag}>{tag}</span>)}</div>
        <AuthorCard /><Link href="/menu" className="blog-story-action">{jollofArticle.action}</Link></>}
    </article>
  </section>;
}

function Contents() {
  return <nav className="blog-story-toc" aria-label="In this story"><h2>IN THIS STORY</h2>
    {sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
  </nav>;
}

function AuthorCard() {
  return <aside className="blog-author-card"><h2>{jollofArticle.authorName}</h2><p>{jollofArticle.authorRole}</p></aside>;
}

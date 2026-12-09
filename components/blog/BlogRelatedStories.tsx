import BlogPostCard from './BlogPostCard';
import { blogPosts, type BlogPost } from '@/data/blog';

export default function BlogRelatedStories({ currentPost }: { currentPost: BlogPost }) {
  const featuredRelatedIds = ['morning-routine', 'market-day', 'hibiscus-drink'];
  const related = currentPost.id === 'jollof-story'
    ? blogPosts.filter((post) => featuredRelatedIds.includes(post.id))
    : blogPosts.filter((post) => post.id !== currentPost.id).slice(0, 3);
  return <section className="blog-related-stories">
    <p>KEEP READING</p><h2>Another little helping.</h2>
    <div className="journal-grid">{related.map((post) => <BlogPostCard key={post.id} post={post} />)}</div>
  </section>;
}

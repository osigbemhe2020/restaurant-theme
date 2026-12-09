'use client';

import { useState } from 'react';
import { blogCategories } from '@/data/blog';
import BlogPostCard from './BlogPostCard';
import type { BlogCategory, BlogPost } from '@/data/blog';

interface BlogCategoryPostsProps {
  category: BlogCategory;
  posts: BlogPost[];
}

export default function BlogCategoryPosts({ category, posts }: BlogCategoryPostsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter((post) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <section className="category-posts">
      <div className="category-nav">
        {blogCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`category-chip ${cat.id === category.id ? 'category-chip-active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="archive-tools">
        <div className="search-field">
          <label htmlFor="search" className="field-label">
            Search this category
          </label>
          <input
            id="search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or topic..."
            className="search-input"
          />
        </div>
        <button type="button" className="sort-order">
          Sort: Newest first ▾
        </button>
      </div>

      <div className="journal-grid">
        {filteredPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="pagination">
        <p className="pagination-summary">Showing {filteredPosts.length} articles</p>
        <div className="pagination-nav">
          <button type="button" className="page-chip page-chip-active">
            1
          </button>
          <button type="button" className="page-chip">
            2
          </button>
          <button type="button" className="page-chip">
            3
          </button>
          <button type="button" className="page-chip-next">
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}

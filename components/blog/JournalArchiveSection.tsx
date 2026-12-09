'use client';

import { useState } from 'react';
import { blogCategories, blogPosts } from '@/data/blog';
import BlogPostCard from './BlogPostCard';

export default function JournalArchiveSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategoryLabel = blogCategories.find(c => c.id === activeCategory)?.label;
  
  const filteredPosts = blogPosts
    .filter((post) => !post.featured)
    .filter((post) => {
      if (activeCategory !== 'all' && post.category !== activeCategoryLabel) {
        return false;
      }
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
    <section className="journal-archive">
      <div className="journal-category-nav">
        {blogCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.id)}
            className={`journal-chip ${activeCategory === category.id ? 'journal-chip-active' : ''}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="archive-tools">
        <div className="search-field">
          <label htmlFor="search" className="field-label">
            Search articles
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
        <button type="button" className="archive-sort">
          Sort: Newest first ▾
        </button>
      </div>

      <div className="journal-grid">
        {filteredPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="pagination">
        <p className="pagination-summary">Showing 6 of 12 articles</p>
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

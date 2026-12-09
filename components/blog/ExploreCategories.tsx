import Link from 'next/link';
import { blogCategories } from '@/data/blog';

interface ExploreCategoriesProps {
  currentCategory: string;
}

export default function ExploreCategories({ currentCategory }: ExploreCategoriesProps) {
  const otherCategories = blogCategories.filter((c) => c.id !== currentCategory && c.id !== 'all');

  return (
    <section className="explore-categories">
      <p className="explore-eyebrow">EXPLORE JOURNAL CATEGORIES</p>
      <h2 className="explore-heading">More from our journal</h2>

      <div className="related-categories">
        {otherCategories.map((category) => (
          <Link
            key={category.id}
            href={`/journal/${category.id}`}
            className="journal-category-card"
          >
            <h3 className="category-card-heading">{category.label}</h3>
            <p className="category-card-description">
              Stories and recipes from our kitchen.
            </p>
            <p className="category-count-action">
              12 articles →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Image from 'next/image';
import type { BlogCategory } from '@/data/blog';

interface BlogCategoryIntroProps {
  category: BlogCategory;
}

export default function BlogCategoryIntro({ category }: BlogCategoryIntroProps) {
  return (
    <section className="blog-category-intro">
      <nav aria-label="Breadcrumb" className="blog-breadcrumb">
        Journal / {category.label}
      </nav>

      <div className="category-editorial">
        <div className="category-copy">
          <p className="category-eyebrow">FROM THE KITCHEN</p>
          <h1 className="category-heading">{category.label}</h1>
          <p className="category-description">
            Stories, recipes, and inspiration from our kitchen.
          </p>
          <p className="category-editor">By Chinedu Okafor</p>
        </div>
        <div className="category-photograph">
          <Image
            src="/landing/bun.jpg"
            alt="Chef preparing food in kitchen"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px"
            className="site-image-cover"
          />
        </div>
      </div>
    </section>
  );
}

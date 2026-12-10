import Image from 'next/image';
import type { CategoryInfo } from '@/data/menu';

interface MenuHeroSectionProps {
  categoryInfo: CategoryInfo;
  onResetCategory?: () => void;
}

export default function MenuHeroSection({
  categoryInfo,
  onResetCategory,
}: MenuHeroSectionProps) {
  if (categoryInfo.heroImage && categoryInfo.id !== 'all') {
    return (
      <section className="menu-category-intro" aria-labelledby="category-hero-heading">
        {categoryInfo.breadcrumb && (
          <nav aria-label="Breadcrumb" className="menu-breadcrumb">
            <span>{categoryInfo.breadcrumb}</span>
          </nav>
        )}

        <div className="menu-category-hero">
          <div className="menu-category-info">
            <p className="menu-hero-eyebrow">{categoryInfo.eyebrow}</p>
            <h1 id="category-hero-heading" className="menu-category-heading">
              {categoryInfo.heading}
            </h1>
            <p className="menu-hero-lead">{categoryInfo.description}</p>
            {onResetCategory && (
              <button
                type="button"
                onClick={onResetCategory}
                className="menu-browse-btn"
              >
                Browse all good things
              </button>
            )}
          </div>

          <div className="menu-category-oval-image">
            <Image
              src={categoryInfo.heroImage.src}
              alt={categoryInfo.heroImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 280px, (max-width: 1024px) 460px, 560px"
              className="site-image-cover"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="menu-hero" aria-labelledby="menu-hero-heading">
      <p className="menu-hero-eyebrow">{categoryInfo.eyebrow}</p>
      <h1 id="menu-hero-heading" className="menu-hero-heading">
        {categoryInfo.heading}
      </h1>
      <p className="menu-hero-lead">{categoryInfo.description}</p>
    </section>
  );
}

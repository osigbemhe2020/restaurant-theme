'use client';

import { useState } from 'react';
import { galleryCategories, galleryImages, type GalleryImage } from '@/data/gallery';
import GalleryImageCard from './GalleryImageCard';

export default function GalleryCollectionSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages =
    activeCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const fullImages = filteredImages.filter((img) => img.layout === 'full');
  const halfImages = filteredImages.filter((img) => img.layout === 'half');
  const thirdImages = filteredImages.filter((img) => img.layout === 'third');

  return (
    <section className="gallery-collection">
      <div className="gallery-category-nav">
        {galleryCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.id)}
            className={`gallery-chip ${activeCategory === category.id ? 'gallery-chip-active' : ''}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {fullImages.map((image) => (
          <GalleryImageCard key={image.id} image={image} />
        ))}

        {halfImages.length > 0 && (
          <div className="gallery-row gallery-row-half">
            {halfImages.map((image) => (
              <GalleryImageCard key={image.id} image={image} />
            ))}
          </div>
        )}

        {thirdImages.length > 0 && (
          <div className="gallery-row gallery-row-third">
            {thirdImages.map((image) => (
              <GalleryImageCard key={image.id} image={image} />
            ))}
          </div>
        )}
      </div>

      <p className="gallery-footer-text">
        All images captured in our Lagos neighborhood cafe. Come visit us in person.
      </p>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { landingData } from '@/data/landing.data';
import { useCartStore } from '@/store/useCartStore';

import { RevealGroup, RevealItem } from '@/components/animate/reveal';
import Link from 'next/link';

type Product = typeof landingData.featuredMenu.products[number];

export default function FeaturedMenuSection() {
  return (
    <section className="landing-featured-menu">
      <SectionHeading />
      <ProductGrid />
    </section>
  );
}

function SectionHeading() {
  return (
    <div className="landing-section-heading">
      <div className="landing-section-heading-block">
        <p className="landing-eyebrow">{landingData.featuredMenu.eyebrow}</p>
        <h2 className="landing-heading-lg">{landingData.featuredMenu.heading}</h2>
        <p className="landing-body">{landingData.featuredMenu.description}</p>
      </div>
      <Link href="/menu" className="landing-button-secondary-long">{landingData.featuredMenu.action}</Link>
    </div>
  );
}

function ProductGrid() {
  return (
    <RevealGroup className="landing-product-grid" gap={0.07}>
      {landingData.featuredMenu.products.map((product) => (
        <RevealItem key={product.id} className="landing-reveal-full" distance={14}>
          <ProductCard product={product} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  // Parse price string like "₦4,500" → number 4500
  const unitPrice = parseInt(product.price.replace(/[^\d]/g, ''), 10) || 0;

  function handleAdd() {
    addItem({
      id: String(product.id),
      name: product.name,
      detail: product.description,
      image: product.image,
      unitPrice,
    });
  }

  return (
    <div className={`landing-product-card group`}>
      <div className="landing-product-image">
        <Image src={product.image} alt={product.name} fill className="landing-image-zoom" />
        <div
          className="landing-product-overlay"
          style={{ background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(35, 18, 11, 0.701961) 100%)' }}
        >
          <div className="landing-product-overlay-copy">
            <div className="landing-product-overlay-title">
              <h3 className="landing-product-name">{product.name}</h3>
              <p className="landing-product-description">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="landing-product-meta">
        <p className="landing-price">{product.price}</p>
        <p className="landing-availability">{landingData.featuredMenu.availabilityLabel}</p>
      </div>
      <p className="landing-body-small landing-product-description-truncated">{product.description}</p>
      <p className="landing-dietary">{product.dietary}</p>
      <button className="landing-button-primary landing-product-button" onClick={handleAdd}>
        {landingData.featuredMenu.addToCartLabel}
      </button>
    </div>
  );
}

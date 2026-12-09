'use client';

import Image from 'next/image';
import { landingData } from '@/data/landing.data';
import { useCartStore } from '@/store/useCartStore';
import { HOVER } from '@/components/animate/motion';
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
        <RevealItem key={product.id} className="h-full" distance={14}>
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
        <Image src={product.image} alt={product.name} fill className={`object-cover ${HOVER.imageZoom}`} />
        <div
          className="landing-product-overlay"
          style={{ background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(35, 18, 11, 0.701961) 100%)' }}
        >
          <div className="flex justify-between items-end gap-5">
            <div className="flex flex-col items-start gap-2.5">
              <h3 className="landing-product-name">{product.name}</h3>
              <p className="text-background text-base leading-7">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="landing-product-meta">
        <p className="landing-price">{product.price}</p>
        <p className="landing-availability">{landingData.featuredMenu.availabilityLabel}</p>
      </div>
      <p className="landing-body-small min-h-[66px]">{product.description}</p>
      <p className="landing-dietary">{product.dietary}</p>
      <button className="landing-button-primary w-full" onClick={handleAdd}>
        {landingData.featuredMenu.addToCartLabel}
      </button>
    </div>
  );
}

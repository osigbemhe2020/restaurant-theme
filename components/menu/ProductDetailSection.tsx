'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { ProductItem } from '@/data/menu-products';
import { useCartStore } from '@/store/useCartStore';

interface ProductDetailSectionProps {
  product: ProductItem;
}

export default function ProductDetailSection({ product }: ProductDetailSectionProps) {
  const [selectedHeat, setSelectedHeat] = useState('Medium');
  const [selectedProtein, setSelectedProtein] = useState('Chargrilled chicken thigh');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  const heatOptions = ['Mild', 'Medium', 'Hot'];
  const proteinOptions = ['Chargrilled chicken thigh', 'Grilled steak', 'Fried fish'];

  // Parse price string like "₦5,500" → number 5500
  const unitPrice = parseInt(product.price.replace(/[^\d]/g, ''), 10) || 0;

  function handleAddToCart() {
    addItem(
      {
        id: product.id,
        name: product.name,
        detail: `${selectedProtein} · ${selectedHeat} heat${note ? ` · ${note}` : ''}`,
        image: product.image,
        unitPrice,
      },
      quantity,
    );
    setAdded(true);
    setTimeout(() => router.push('/cart'), 800);
  }

  return (
    <section className="product-detail">
      <nav aria-label="Breadcrumb" className="product-breadcrumb">
        Menu / {product.name}
      </nav>

      <div className="product-split">
        <div className="image-gallery">
          <div className="main-image">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 630px"
              className="site-image-cover"
            />
          </div>
          <div className="gallery-thumbnails">
            {[1, 2, 3].map((i) => (
              <div key={i} className="thumbnail">
                <Image
                  src={product.image}
                  alt={`${product.name} view ${i}`}
                  fill
                  sizes="(max-width: 768px) 33vw, 199px"
                  className="site-image-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="product-information">
          <p className="product-eyebrow">FOOD — {product.category}</p>
          <h1 className="product-heading">{product.name}</h1>

          <div className="price-stock">
            <span className="base-price">{product.price}</span>
            <span className="availability">{product.availability}</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="divider" />

          <p className="option-label">How spicy do you like it?</p>
          <div className="category-navigation">
            {heatOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedHeat(option)}
                className={`category-chip ${selectedHeat === option ? 'category-chip-active' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>

          <p className="option-label">Choose your protein</p>
          <div className="category-navigation">
            {proteinOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedProtein(option)}
                className={`category-chip ${selectedProtein === option ? 'category-chip-active' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>

          <p className="option-description">{selectedProtein}, fried golden plantain, and herb slaw.</p>

          <div className="form-field">
            <label htmlFor="note" className="field-label">
              Add a note
            </label>
            <input
              id="note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Special requests..."
              className="input-field"
            />
          </div>

          <div className="quantity-order">
            <div className="quantity-selector">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="quantity-btn"
              >
                −
              </button>
              <span className="quantity">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
            <button type="button" className="primary-action" onClick={handleAddToCart} disabled={added}>
              {added ? 'Added! Going to cart…' : `Add to cart - ₦${(unitPrice * quantity).toLocaleString()}`}
            </button>
          </div>

          <p className="delivery-note">Free delivery for orders over ₦10,000</p>
        </div>
      </div>
    </section>
  );
}

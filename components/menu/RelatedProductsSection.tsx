import MenuProductCard from './MenuProductCard';
import type { ProductItem } from '@/data/menu-products';

interface RelatedProductsSectionProps {
  products: ProductItem[];
}

export default function RelatedProductsSection({ products }: RelatedProductsSectionProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="related-products">
      <p className="related-eyebrow">MORE FROM OUR KITCHEN</p>
      <h2 className="related-heading">Make a meal of it.</h2>

      <div className="product-grid">
        {products.map((product) => (
          <MenuProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

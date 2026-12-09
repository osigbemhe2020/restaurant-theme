import Image from 'next/image';
import Link from 'next/link';
import { HOVER } from '@/components/animate/motion';
import { Reveal } from '@/components/animate/reveal';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  availability: string;
  availabilityType: string;
  description: string;
  dietary: string;
  action: string;
  actionVariant: string;
}

interface MenuProductCardProps {
  product: ProductItem;
}

export default function MenuProductCard({ product }: MenuProductCardProps) {
  const isLimited = product.availabilityType === 'limited';

  return (
    <Reveal className="w-full" distance={14}>
    <Link href={`/menu/${product.id}`} className="menu-card-link group">
      <article className="menu-card">
        <div className="menu-card-visual">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 353px"
            className={`object-cover ${HOVER.imageZoom}`}
          />
          <div className="menu-card-overlay">
            <span className="menu-card-category">{product.category}</span>
            <h3 className="menu-card-name">{product.name}</h3>
          </div>
        </div>

        <div className="menu-card-meta">
          <span className="menu-card-price">{product.price}</span>
          <span
            className={
              isLimited ? 'menu-card-avail-limited' : 'menu-card-avail-instock'
            }
          >
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                isLimited ? 'bg-primary' : 'bg-success'
              }`}
              aria-hidden="true"
            />
            {product.availability}
          </span>
        </div>

        <p className="menu-card-desc">{product.description}</p>
        <p className="menu-card-dietary">{product.dietary}</p>

        <button
          type="button"
          className={
            product.actionVariant === 'secondary'
              ? 'menu-btn-secondary'
              : 'menu-btn-primary'
          }
        >
          {product.action}
        </button>
      </article>
    </Link>
    </Reveal>
  );
}

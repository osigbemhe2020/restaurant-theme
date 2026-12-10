import Image from 'next/image';
import Link from 'next/link';
import { landingData } from '@/data/landing.data';

interface CartExtraProduct { id: string | number; name: string; image: string; price: string; description: string; dietary: string; category?: string; }

export default function CartExtras({ title = 'A little something extra?', products = landingData.featuredMenu.products }: {
  title?: string; products?: readonly CartExtraProduct[];
}) {
  return (
    <section className="cart-extras">
      <h2>{title}</h2>
      <div className="cart-extra-grid">
        {products.map((product) => <article className="cart-extra-card" key={product.id}>
          <div className="cart-extra-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 767px) 100vw, 33vw" />
            <div className="cart-extra-overlay"><h3>{product.name}</h3>{product.category && <span>{product.category}</span>}</div>
          </div>
          <div className="cart-extra-meta"><strong>{product.price}</strong><span>● Available</span></div>
          <p>{product.description}</p><small>{product.dietary}</small>
          <Link href={`/menu/${product.id}`} className="landing-button-primary landing-product-button">Choose options +</Link>
        </article>)}
      </div>
    </section>
  );
}

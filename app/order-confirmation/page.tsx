import type { Metadata } from 'next';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import CartExtras from '@/components/cart/CartExtras';
import ConfirmationContent from '@/components/confirmation/ConfirmationContent';
import { menuProducts } from '@/data/menu-products';

export const metadata: Metadata = {
  title: 'Order Confirmation | SME PAD',
  description: 'Your order confirmation preview and delivery details.',
};

const nextTreats = menuProducts.filter((product) =>
  ['brown-butter-bun', 'sunny-side-toast', 'chocolate-cookie'].includes(product.id));

export default function OrderConfirmationPage() {
  return <div className="app-route-page">
    <Header />
    <main className="app-route-main">
      <ConfirmationContent />
      <CartExtras title="Until the next delicious thing." products={nextTreats} />
    </main>
    <Footer />
  </div>;
}

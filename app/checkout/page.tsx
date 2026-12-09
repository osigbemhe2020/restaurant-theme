import type { Metadata } from 'next';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import CheckoutHero from '@/components/checkout/CheckoutHero';
import CheckoutFlow from '@/components/checkout/CheckoutFlow';
import '@/components/cart/cart.css';
import '@/components/checkout/checkout.css';

export const metadata: Metadata = {
  title: 'Checkout | SME PAD',
  description: 'Add your details and preview your order.',
};

export default function CheckoutPage() {
  return <div className="flex min-h-screen flex-col bg-background">
    <Header />
    <main className="flex flex-1 flex-col">
      <CheckoutHero />
      <CheckoutFlow />
    </main>
    <Footer />
  </div>;
}

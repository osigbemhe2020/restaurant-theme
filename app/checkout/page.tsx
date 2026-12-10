import type { Metadata } from 'next';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import CheckoutHero from '@/components/checkout/CheckoutHero';
import CheckoutFlow from '@/components/checkout/CheckoutFlow';

export const metadata: Metadata = {
  title: 'Checkout | SME PAD',
  description: 'Add your details and preview your order.',
};

export default function CheckoutPage() {
  return <div className="app-route-page">
    <Header />
    <main className="app-route-main">
      <CheckoutHero />
      <CheckoutFlow />
    </main>
    <Footer />
  </div>;
}

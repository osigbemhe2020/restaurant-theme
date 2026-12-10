import { Reveal } from '@/components/animate/reveal';
import type { Metadata } from 'next';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import CartHero from '@/components/cart/CartHero';
import CartContents from '@/components/cart/CartContents';

export const metadata: Metadata = {
  title: 'Your Bag | SME PAD',
  description: 'Review your order and get ready for something delicious.',
};

export default function CartPage() {
  return (
    <div className="app-route-page">
      <Header />
      <main className="app-route-main">
<Reveal className="app-reveal-full" distance={16}><CartHero /></Reveal>
<Reveal className="app-reveal-full" distance={16}><CartContents /></Reveal>
      </main>
      <Footer />
    </div>
  );
}

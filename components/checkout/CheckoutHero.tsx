import Link from 'next/link';

export default function CheckoutHero() {
  return <header className="checkout-hero">
    <Link href="/cart" className="checkout-back-mobile">← Back to your bag</Link>
    <p className="checkout-breadcrumb">YOUR BAG → CHECKOUT → GOOD THINGS AHEAD</p>
    <h1>Almost time to tuck in.</h1>
    <p className="checkout-intro">Your favorites, your details, your way. One last look before the kitchen gets started.</p>
  </header>;
}

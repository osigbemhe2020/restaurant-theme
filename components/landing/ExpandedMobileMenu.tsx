import Link from 'next/link';
import { cartItems } from '@/components/cart/cart.data';

const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Menu & products', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];
const categoryLinks = [
  { label: 'Brunch', href: '/menu?category=brunch' },
  { label: 'Big plates', href: '/menu?category=big-plates' },
  { label: 'Bakery', href: '/menu?category=bakery' },
  { label: 'Drinks', href: '/menu?category=drinks' },
  { label: 'Catering', href: '/about#catering' },
];

export default function ExpandedMobileMenu({ brand }: { brand: string }) {
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return <details className="landing-mobile-menu">
    <summary aria-label="Toggle navigation menu"><span className="landing-menu-icon" aria-hidden="true" /><span className="landing-menu-close" aria-hidden="true">×</span></summary>
    <div className="landing-mobile-menu-panel">
      <div className="landing-mobile-menu-header"><span>{brand}</span></div>
      <p className="landing-mobile-menu-state">THE WHOLE NEIGHBORHOOD, AT A GLANCE</p>
      <nav className="landing-expanded-links" aria-label="Expanded navigation">
        {pageLinks.map((link) => <Link href={link.href} className="landing-expanded-link" key={link.href}>{link.label}<span aria-hidden="true">↗</span></Link>)}
      </nav>
      <nav className="landing-expanded-categories" aria-label="Menu categories">
        {categoryLinks.map((link) => <Link href={link.href} key={link.label}>{link.label} ↗</Link>)}
      </nav>
      <Link href="/menu" className="landing-expanded-order">Order something good →</Link>
      <Link href="/cart" className="landing-expanded-bag">Your bag ({count}) · ₦{total.toLocaleString()} →</Link>
      <div className="landing-expanded-contact"><p>14 Aminu Kano Crescent, Wuse Zone 5, Abuja. Open daily 8am–10pm.</p>
        <a href="tel:+2348005550142">+234 800 555 0142</a>
        <div><a href="#instagram">Instagram ↗</a><a href="#tiktok">TikTok ↗</a><a href="#facebook">Facebook ↗</a></div>
        <p>Good food. Good company. Powered by SME Pad.</p>
      </div>
    </div>
  </details>;
}

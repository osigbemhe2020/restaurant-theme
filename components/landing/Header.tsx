import { landingData } from '@/data/landing.data';
import ExpandedMobileMenu from './ExpandedMobileMenu';
import CartBadge from './CartBadge';

export interface HeaderData {
  announcement?: string;
  brandName?: string;
  navigation?: readonly { label: string; href: string }[];
  cartLabel?: string;
  orderLabel?: string;
}

export default function Header({ data }: { data?: HeaderData }) {
  const brand = data?.brandName ?? landingData.brandName;
  const announcementText = data?.announcement ?? landingData.header.announcement;
  const navLinks = data?.navigation ?? landingData.header.navigation;
  const cartLabel = data?.cartLabel ?? landingData.header.cartLabel;
  const orderLabel = data?.orderLabel ?? landingData.header.orderLabel;

  return (
    <header className="landing-header">
      <Announcement text={announcementText} />
      <Navigation
        brand={brand}
        navLinks={navLinks}
        cartLabel={cartLabel}
        orderLabel={orderLabel}
      />
    </header>
  );
}

function Announcement({ text }: { text: string }) {
  return (
    <div className="landing-announcement">
      <p className="landing-announcement-text">
        <span>{text}</span>
        <span className="mx-[50px]">{text}</span>
        <span className="mx-[50px]">{text}</span>
      </p>
    </div>
  );
}

function Navigation({
  brand,
  navLinks,
  cartLabel,
  orderLabel,
}: {
  brand: string;
  navLinks: readonly { label: string; href: string }[];
  cartLabel: string;
  orderLabel: string;
}) {
  return (
    <nav className="landing-navigation">
      <Logo brand={brand} />
      <NavLinks links={navLinks} className="landing-desktop-links" />
      <OrderActions
        cartLabel={cartLabel}
        orderLabel={orderLabel}
        className="landing-desktop-actions"
      />
      <ExpandedMobileMenu brand={brand} />
    </nav>
  );
}

function Logo({ brand }: { brand: string }) {
  return <div className="landing-logo">{brand}</div>;
}

function NavLinks({
  links,
  className = '',
}: {
  links: readonly { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={`landing-navigation-links ${className}`}>
      {links.map((link) => (
        <a key={link.href + link.label} href={link.href} className="landing-nav-link">
          {link.label}
        </a>
      ))}
    </div>
  );
}

function OrderActions({
  cartLabel,
  orderLabel,
  className = '',
}: {
  cartLabel: string;
  orderLabel: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <CartBadge label={cartLabel} />
      <button className="landing-button-primary">{orderLabel}</button>
    </div>
  );
}


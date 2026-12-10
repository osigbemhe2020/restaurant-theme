import { landingData } from '@/data/landing.data';

export interface FooterData {
  brandName?: string;
  description: string;
  socialHandles: string;
  navigationGroups: readonly {
    title: string;
    links: readonly { label: string; href: string }[];
  }[];
  copyright: string;
  legalLinks: readonly { label: string; href: string }[];
}

export default function Footer({ data }: { data?: FooterData }) {
  const footerContent = data ?? landingData.footer;
  const brand = data?.brandName ?? landingData.brandName;

  return (
    <footer className="landing-footer">
      <FooterContent brand={brand} footer={footerContent} />
      <LegalInformation
        copyright={footerContent.copyright}
        legalLinks={footerContent.legalLinks}
      />
    </footer>
  );
}

function FooterContent({
  brand,
  footer,
}: {
  brand: string;
  footer: FooterData | typeof landingData.footer;
}) {
  return (
    <div className="landing-footer-content">
      <BrandInformation
        brand={brand}
        description={footer.description}
        socialHandles={footer.socialHandles}
      />
      {footer.navigationGroups.map((group) => (
        <FooterNavigation key={group.title} group={group} />
      ))}
    </div>
  );
}

function BrandInformation({
  brand,
  description,
  socialHandles,
}: {
  brand: string;
  description: string;
  socialHandles: string;
}) {
  return (
    <div className="landing-brand-information">
      <div className="landing-footer-logo">{brand}</div>
      <p className="landing-footer-description">{description}</p>
      <p className="landing-footer-social">{socialHandles}</p>
    </div>
  );
}

function FooterNavigation({
  group,
}: {
  group: { title: string; links: readonly { label: string; href: string }[] };
}) {
  return (
    <div className="landing-footer-navigation">
      <h4 className="landing-footer-heading">
        {group.title}
      </h4>
      {group.links.map((link) => (
        <a
          key={link.href + link.label}
          href={link.href}
          className="landing-footer-link"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function LegalInformation({
  copyright,
  legalLinks,
}: {
  copyright: string;
  legalLinks: readonly { label: string; href: string }[];
}) {
  return (
    <div className="landing-legal">
      <p className="landing-legal-copyright">
        {copyright}
      </p>
      <div className="landing-legal-links">
        {legalLinks.map((link) => (
          <a
            key={link.href + link.label}
            href={link.href}
            className="landing-legal-link"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

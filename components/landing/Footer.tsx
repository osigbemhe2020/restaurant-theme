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
      <p className="text-background text-base leading-7">{description}</p>
      <p className="text-background text-sm leading-lg">{socialHandles}</p>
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
      <h4 className="font-gabarito text-background text-sm leading-md font-semibold">
        {group.title}
      </h4>
      {group.links.map((link) => (
        <a
          key={link.href + link.label}
          href={link.href}
          className="font-gabarito text-background text-sm leading-lg"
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
      <p className="font-gabarito text-background text-xs leading-md flex-1">
        {copyright}
      </p>
      <div className="flex gap-md">
        {legalLinks.map((link) => (
          <a
            key={link.href + link.label}
            href={link.href}
            className="font-gabarito text-background text-xs leading-md"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';

export interface ConversionData {
  eyebrow: string;
  heading: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

interface MenuConversionSectionProps {
  data: ConversionData;
}

export default function MenuConversionSection({
  data,
}: MenuConversionSectionProps) {
  return (
    <section className="menu-conversion" aria-labelledby="menu-conversion-heading">
      <p className="menu-conversion-eyebrow">{data.eyebrow}</p>
      <h2 id="menu-conversion-heading" className="menu-conversion-heading">
        {data.heading}
      </h2>
      <p className="menu-conversion-desc">{data.description}</p>
      <Link href={data.actionHref} className="menu-conversion-btn">
        {data.actionLabel}
      </Link>
    </section>
  );
}

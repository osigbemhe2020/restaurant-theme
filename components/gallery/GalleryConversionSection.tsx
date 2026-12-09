import Link from 'next/link';

interface GalleryConversionSectionProps {
  conversion: {
    eyebrow: string;
    heading: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  };
}

export default function GalleryConversionSection({ conversion }: GalleryConversionSectionProps) {
  return (
    <section className="gallery-conversion">
      <p className="conversion-eyebrow">{conversion.eyebrow}</p>
      <h2 className="conversion-heading">{conversion.heading}</h2>
      <p className="conversion-description">{conversion.description}</p>
      <Link href={conversion.actionHref} className="conversion-action">
        {conversion.actionLabel}
      </Link>
    </section>
  );
}

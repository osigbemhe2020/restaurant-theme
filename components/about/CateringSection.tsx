import Image from 'next/image';
import Link from 'next/link';
import { aboutData } from '@/data/about';

interface CateringSectionProps {
  data?: typeof aboutData.catering;
}

export default function CateringSection({ data }: CateringSectionProps) {
  const catering = data ?? aboutData.catering;

  return (
    <section
      id="catering"
      className="about-catering"
      aria-labelledby="catering-heading"
    >
      <div className="about-catering-split">
        <div className="about-catering-visual">
          <Image
            src={catering.image.src}
            alt={catering.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 570px"
            className="site-image-cover"
          />
        </div>

        <div className="about-catering-copy">
          <p className="about-catering-eyebrow">{catering.eyebrow}</p>
          <h2 id="catering-heading" className="about-catering-heading">
            {catering.heading}
          </h2>

          {catering.descriptions.map((desc, index) => (
            <p key={index} className="about-catering-desc">
              {desc}
            </p>
          ))}

          <Link href={catering.action.href} className="about-catering-btn">
            {catering.action.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

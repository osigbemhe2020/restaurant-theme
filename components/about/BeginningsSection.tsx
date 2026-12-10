import Image from 'next/image';
import { aboutData } from '@/data/about';

interface BeginningsSectionProps {
  data?: typeof aboutData.beginnings;
}

export default function BeginningsSection({ data }: BeginningsSectionProps) {
  const beginnings = data ?? aboutData.beginnings;

  return (
    <section className="about-beginnings" aria-labelledby="beginnings-heading">
      <div className="about-beginnings-visual">
        <Image
          src={beginnings.image.src}
          alt={beginnings.image.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1312px"
          className="site-image-cover"
        />
      </div>

      <div className="about-beginnings-story">
        <h2 id="beginnings-heading" className="about-beginnings-heading">
          {beginnings.heading}
        </h2>

        <div className="about-beginnings-copy">
          {beginnings.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-beginnings-text">
              {paragraph}
            </p>
          ))}
          <p className="about-beginnings-signature">{beginnings.signature}</p>
        </div>
      </div>
    </section>
  );
}

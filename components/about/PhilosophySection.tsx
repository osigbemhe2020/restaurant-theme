import Image from 'next/image';
import { aboutData } from '@/data/about';
import PhilosophyPrinciple from './PhilosophyPrinciple';

interface PhilosophySectionProps {
  data?: typeof aboutData.philosophy;
}

export default function PhilosophySection({ data }: PhilosophySectionProps) {
  const philosophy = data ?? aboutData.philosophy;

  return (
    <section className="about-philosophy" aria-labelledby="philosophy-heading">
      <p className="about-philosophy-eyebrow">{philosophy.eyebrow}</p>

      <div className="about-philosophy-split">
        <div className="about-philosophy-principles">
          <h2 id="philosophy-heading" className="about-philosophy-heading">
            {philosophy.heading}
          </h2>

          {philosophy.principles.map((item) => (
            <PhilosophyPrinciple key={item.id} principle={item} />
          ))}
        </div>

        <div className="about-philosophy-image-wrap">
          <Image
            src={philosophy.image.src}
            alt={philosophy.image.alt}
            fill
            sizes="(max-width: 1024px) 360px, 540px"
            className="site-image-cover"
          />
        </div>
      </div>
    </section>
  );
}

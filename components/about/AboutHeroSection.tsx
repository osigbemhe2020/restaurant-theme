import { aboutData } from '@/data/about';

interface AboutHeroSectionProps {
  data?: typeof aboutData.introduction;
}

export default function AboutHeroSection({ data }: AboutHeroSectionProps) {
  const intro = data ?? aboutData.introduction;

  return (
    <section className="about-intro" aria-labelledby="about-intro-heading">
      <p className="about-intro-eyebrow">{intro.eyebrow}</p>
      <h1 id="about-intro-heading" className="about-intro-heading">
        {intro.heading}
      </h1>
      <p className="about-intro-lead">{intro.description}</p>
    </section>
  );
}

interface GalleryHeroSectionProps {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
  };
}

export default function GalleryHeroSection({ hero }: GalleryHeroSectionProps) {
  return (
    <section className="gallery-hero">
      <p className="gallery-eyebrow">{hero.eyebrow}</p>
      <h1 className="gallery-heading">{hero.heading}</h1>
      <p className="gallery-description">{hero.description}</p>
    </section>
  );
}

interface BlogHeroSectionProps {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
  };
}

export default function BlogHeroSection({ hero }: BlogHeroSectionProps) {
  return (
    <section className="blog-hero">
      <p className="blog-eyebrow">{hero.eyebrow}</p>
      <h1 className="blog-heading">{hero.heading}</h1>
      <p className="blog-description">{hero.description}</p>
    </section>
  );
}

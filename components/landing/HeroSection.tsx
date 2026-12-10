import Image from 'next/image';
import type { CSSProperties } from 'react';
import { landingData } from '@/data/landing.data';

export default function HeroSection() {
  return (
    <section className="landing-hero">
      <HeroEditorial />
      <HeroVisual />
      <HeroCaption />
    </section>
  );
}

function HeroEditorial() {
  return (
    <div className="landing-hero-editorial">
      <HeroHeadline />
      <HeroIntroduction />
    </div>
  );
}

function HeroHeadline() {
  return (
    <div className="landing-hero-headline">
      <p className="landing-eyebrow m-fade-up" style={{ "--delay": "80ms" } as CSSProperties}>{landingData.hero.eyebrow}</p>
      <h1 className="landing-heading">
        {landingData.hero.headingLines.map((line, index) => (
          <span key={line} className="landing-hero-line">
            <span className="m-line" style={{ "--i": index } as CSSProperties}>{line}</span>
          </span>
        ))}
      </h1>
    </div>
  );
}

function HeroIntroduction() {
  return (
    <div className="landing-hero-introduction m-fade-up" style={{ "--delay": "220ms" } as CSSProperties}>
      <p className="landing-body">{landingData.hero.description}</p>
      <div className="landing-hero-actions">
        <a href={landingData.hero.actions[0].href} className="landing-button-primary">
          {landingData.hero.actions[0].label}
        </a>
        <a href={landingData.hero.actions[1].href} className="landing-button-secondary">
          {landingData.hero.actions[1].label}
        </a>
      </div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="landing-hero-visual m-fade-in" style={{ "--delay": "180ms" } as CSSProperties}>
      <Image
        src={landingData.hero.image.src}
        alt={landingData.hero.image.alt}
        fill
        className="landing-hero-image landing-image-cover"
        priority
      />
      <KitchenSeal />
    </div>
  );
}

function KitchenSeal() {
  return (
    <div className="landing-kitchen-seal m-fade-up" style={{ "--delay": "450ms" } as CSSProperties}>
      <div className="landing-kitchen-seal-text">
        {landingData.hero.sealLines.map((line, index) => (
          <span key={line} className="landing-kitchen-seal-line">
            <span className="m-line" style={{ "--i": index } as CSSProperties}>{line}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroCaption() {
  return (
    <div className="landing-hero-caption">
      <p className="landing-caption">{landingData.hero.caption}</p>
      <p className="landing-caption landing-hero-location">{landingData.hero.location}</p>
    </div>
  );
}

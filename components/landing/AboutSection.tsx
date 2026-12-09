import Image from 'next/image';
import Link from 'next/link';
import { landingData } from '@/data/landing.data';

export default function AboutSection() {
  return (
    <section className="landing-about">
      <StorySplit />
    </section>
  );
}

function StorySplit() {
  return (
    <div className="landing-story-split">
      <StoryImage />
      <StoryCopy />
    </div>
  );
}

function StoryImage() {
  return (
    <div className="landing-story-image">
      <Image
        src={landingData.about.image.src}
        alt={landingData.about.image.alt}
        fill
        className="rounded-[260px] object-cover"
      />
    </div>
  );
}

function StoryCopy() {
  return (
    <div className="landing-story-copy">
      <p className="landing-eyebrow">{landingData.about.eyebrow}</p>
      <h2 className="landing-heading-md">
        {landingData.about.headingLines.map((line, index) => (
          <span key={line}>
            {index > 0 && <br />}
            {line}
          </span>
        ))}
      </h2>
      {landingData.about.paragraphs.map((paragraph) => (
        <p className="landing-body" key={paragraph}>{paragraph}</p>
      ))}
      <Link href="/about">
        <button className="landing-button-secondary-long">
          {landingData.about.action}
        </button>
      </Link>
    </div>
  );
}

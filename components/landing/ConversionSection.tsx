import { landingData } from '@/data/landing.data';

export default function ConversionSection() {
  const { conversion } = landingData;

  return (
    <section className="landing-conversion">
      <p className="landing-eyebrow">{conversion.eyebrow}</p>
      <h2 className="landing-heading-conversion">
        {conversion.heading}
      </h2>
      <p className="landing-body">{conversion.description}</p>
      <button className="landing-button-primary">
        {conversion.action}
      </button>
    </section>
  );
}

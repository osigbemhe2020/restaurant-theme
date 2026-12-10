import Image from 'next/image';
import { landingData } from '@/data/landing.data';
import { RevealGroup, RevealItem } from '@/components/animate/reveal';

type Benefit = typeof landingData.trust.benefits[number];

export default function TrustSection() {
  return (
    <section className="landing-trust">
      <TrustHeading />
      <TrustStatistics />
      <GuestTestimonial />
    </section>
  );
}

function TrustHeading() {
  return (
    <div className="landing-trust-heading">
      <TrustTitle />
      <Benefits />
    </div>
  );
}

function TrustTitle() {
  return (
    <div className="landing-trust-title">
      <p className="landing-eyebrow">{landingData.trust.eyebrow}</p>
      <h2 className="landing-heading-md">
        {landingData.trust.heading}
      </h2>
      <p className="landing-body">{landingData.trust.description}</p>
    </div>
  );
}

function Benefits() {
  return (
    <RevealGroup className="landing-benefits" gap={0.08}>
      {landingData.trust.benefits.map((benefit) => (
        <RevealItem key={benefit.id} className="landing-reveal-full-width" distance={12}>
          <EditorialBenefit benefit={benefit} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function EditorialBenefit({ benefit }: { benefit: Benefit }) {
  return (
    <div className="landing-benefit">
      <p className="landing-benefit-number">
        {benefit.number}
      </p>
      <div className="landing-benefit-copy">
        <h3 className="landing-benefit-title">
          {benefit.title}
        </h3>
        <p className="landing-body">
          {benefit.description}
        </p>
      </div>
    </div>
  );
}

function TrustStatistics() {
  return (
    <div className="landing-trust-statistics" role="region" aria-label="Restaurant statistics">
      <p className="sr-only">{landingData.trust.statistics.join('. ')}</p>
      <div className="landing-trust-track" aria-hidden="true">
        {[0, 1, 2].map((copy) => (
          <div className="landing-trust-group" key={copy}>
            {landingData.trust.statistics.map((stat) => <p key={`${copy}-${stat}`} className="landing-stat">{stat}</p>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function GuestTestimonial() {
  const testimonial = landingData.trust.testimonial;

  return (
    <div className="landing-testimonial">
      <div className="landing-testimonial-image">
        <Image src={testimonial.image.src} alt={testimonial.image.alt} fill className="landing-testimonial-photo landing-image-cover" />
      </div>
      <div className="landing-testimonial-copy">
        <p className="landing-eyebrow">{testimonial.eyebrow}</p>
        <h3 className="landing-heading-sm">{testimonial.quote}</h3>
        <p className="landing-testimonial-author">
          {testimonial.author} • {testimonial.descriptor}
        </p>
      </div>
    </div>
  );
}

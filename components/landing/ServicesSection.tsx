import Image from 'next/image';
import { landingData } from '@/data/landing.data';
import { HOVER } from '@/components/animate/motion';
import { RevealGroup, RevealItem } from '@/components/animate/reveal';

type Service = typeof landingData.services.cards[number];

export default function ServicesSection() {
  return (
    <section className="landing-services">
      <p className="landing-eyebrow">{landingData.services.eyebrow}</p>
      <h2 className="landing-heading-lg">
        {landingData.services.heading}
      </h2>
      <ServiceCards />
    </section>
  );
}

function ServiceCards() {
  return (
    <RevealGroup className="landing-service-cards" gap={0.08}>
      {landingData.services.cards.map((service) => (
        <RevealItem key={service.id} className="h-full flex-1" distance={14}>
          <ServiceCard service={service} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="landing-service-card group">
      <div className="landing-service-image">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className={`object-cover ${HOVER.imageZoom}`}
        />
      </div>
      <h3 className="landing-heading-sm">
        {service.title}
      </h3>
      <p className="landing-body-small">
        {service.description}
      </p>
      <p className="text-primary text-sm leading-lg">{service.price}</p>
      <button className="landing-button-secondary">
        {landingData.services.action}
      </button>
    </div>
  );
}

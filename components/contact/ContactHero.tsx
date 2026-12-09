import { contactPageData } from '@/data/contact';

export default function ContactHero() {
  const { eyebrow, heading, description } = contactPageData.hero;
  return <section className="contact-hero">
    <p>{eyebrow}</p><h1>{heading}</h1><div>{description}</div>
  </section>;
}

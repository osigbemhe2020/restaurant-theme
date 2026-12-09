import { contactPageData } from '@/data/contact';

export default function ContactFaqSection() {
  const { faqs } = contactPageData;
  return <section className="contact-faq">
    <div className="contact-faq-intro"><p>{faqs.eyebrow}</p><h2>{faqs.heading}</h2><div>{faqs.description}</div></div>
    <div className="contact-faq-list">{faqs.items.map((item) => <article key={item.question}>
      <h3>{item.question}</h3><p>{item.answer}</p>
    </article>)}</div>
  </section>;
}

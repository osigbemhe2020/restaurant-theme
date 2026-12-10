import Image from 'next/image';
import { landingData } from '@/data/landing.data';

type ContactField = typeof landingData.contact.fields[number];

export default function ContactSection() {
  return (
    <section className="landing-contact">
      <VisitSplit />
    </section>
  );
}

function VisitSplit() {
  return (
    <div className="landing-visit-split">
      <VisitInformation />
      <QuickContactForm />
    </div>
  );
}

function VisitInformation() {
  const { contact } = landingData;

  return (
    <div className="landing-visit-information">
      <p className="landing-contact-eyebrow">{contact.eyebrow}</p>
      <h2 className="landing-heading-md">
        {contact.headingLines.map((line, index) => (
          <span key={line}>
            {index > 0 && <br />}
            {line}
          </span>
        ))}
      </h2>
      {contact.paragraphs.map((paragraph) => (
        <p className="landing-contact-copy" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <button className="landing-contact-directions">
        {contact.directionsAction}
      </button>
      <div className="landing-contact-image">
        <Image
          src={contact.image.src}
          alt={contact.image.alt}
          fill
          className="landing-image-cover"
        />
      </div>
    </div>
  );
}

function QuickContactForm() {
  const { contact } = landingData;

  return (
    <div className="landing-contact-form">
      <h3 className="landing-form-heading">
        {contact.formHeading}
      </h3>
      {contact.fields.map((field) => <FormField key={field.id} field={field} />)}
      <button className="landing-contact-submit">
        {contact.submitAction}
      </button>
      <p className="landing-contact-response">
        {contact.responseNote}
      </p>
    </div>
  );
}

function FormField({ field }: { field: ContactField }) {
  return (
    <div className="landing-form-field">
      <label htmlFor={field.id} className="landing-form-label">
        {field.label}
      </label>
      {field.type === 'textarea' ? (
        <textarea
          id={field.id}
          placeholder={field.placeholder}
          className="landing-form-textarea"
        />
      ) : (
        <input
          id={field.id}
          type={field.type}
          placeholder={field.placeholder}
          className="landing-form-input"
        />
      )}
    </div>
  );
}

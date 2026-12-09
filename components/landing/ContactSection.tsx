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
      <p className="text-primary text-sm leading-md font-semibold">{contact.eyebrow}</p>
      <h2 className="landing-heading-md">
        {contact.headingLines.map((line, index) => (
          <span key={line}>
            {index > 0 && <br />}
            {line}
          </span>
        ))}
      </h2>
      {contact.paragraphs.map((paragraph) => (
        <p className="text-text-secondary text-base leading-7" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <button className="flex justify-center items-center gap-2.5 px-5 py-[11px] bg-background border border-primary rounded-full text-primary text-base leading-7">
        {contact.directionsAction}
      </button>
      <div className="relative w-full h-[230px]">
        <Image
          src={contact.image.src}
          alt={contact.image.alt}
          fill
          className="object-cover"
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
      <button className="flex justify-center items-center gap-2.5 px-5 py-3 bg-primary rounded-full text-background text-base leading-7">
        {contact.submitAction}
      </button>
      <p className="text-text-secondary text-sm leading-lg">
        {contact.responseNote}
      </p>
    </div>
  );
}

function FormField({ field }: { field: ContactField }) {
  return (
    <div className="landing-form-field">
      <label htmlFor={field.id} className="text-text-primary text-sm leading-lg">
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

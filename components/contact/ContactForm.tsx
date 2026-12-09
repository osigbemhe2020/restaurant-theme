'use client';

import { useState, type FormEvent } from 'react';
import { contactPageData } from '@/data/contact';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return <section className="contact-form-section">
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>{contactPageData.form.title}</h2>
      <label htmlFor="contact-name">Full name *<input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required /></label>
      <label htmlFor="contact-email">Email address *<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label htmlFor="contact-phone">Phone · Optional<input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+234" /></label>
      <label htmlFor="contact-topic">What is this about? *<select id="contact-topic" name="topic" defaultValue="" required>
        <option value="" disabled>Select a topic</option>{contactPageData.form.topics.map((topic) => <option key={topic}>{topic}</option>)}
      </select></label>
      <label htmlFor="contact-message">Your message *<textarea id="contact-message" name="message" rows={4} placeholder="Date, number of guests, dietary needs… tell us a little more." required /></label>
      <label className="contact-consent"><input type="checkbox" required /><span>I agree to the privacy policy. Please use my details to reply to this enquiry.</span></label>
      <button type="submit" disabled={submitted}>{submitted ? 'Message preview saved' : 'Send your message →'}</button>
      {submitted ? <p role="status">Thanks for reaching out. This form is a visual template preview, so your message was not sent.</p>
        : <p>We usually reply within one business day. This form is a visual template preview.</p>}
    </form>
  </section>;
}

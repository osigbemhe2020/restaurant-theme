'use client';

import { useState } from 'react';

interface NewsletterSectionProps {
  newsletter: {
    eyebrow: string;
    heading: string;
    description: string;
    inputLabel: string;
    actionLabel: string;
    note: string;
  };
}

export default function NewsletterSection({ newsletter }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="newsletter-split">
        <div className="newsletter-copy">
          <p className="newsletter-eyebrow">{newsletter.eyebrow}</p>
          <h2 className="newsletter-heading">{newsletter.heading}</h2>
          <p className="newsletter-description">{newsletter.description}</p>
        </div>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <div className="form-field">
            <label htmlFor="email" className="field-label">
              {newsletter.inputLabel}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@example.com"
              required
              className="input-field"
            />
          </div>
          <button type="submit" className="newsletter-action">
            {newsletter.actionLabel}
          </button>
          <p className="newsletter-note">{newsletter.note}</p>
        </form>
      </div>
    </section>
  );
}

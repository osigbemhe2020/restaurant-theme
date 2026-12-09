export default function CustomerDetailsSection() {
  return <section className="checkout-section">
    <h2>02 · YOUR DETAILS</h2>
    <div className="checkout-fields checkout-two-columns">
      <Field id="first-name" label="First name *" placeholder="Dami" required />
      <Field id="last-name" label="Last name *" placeholder="Williams" required />
      <Field id="email" label="Email address *" placeholder="dami@example.com" type="email" required wide />
      <Field id="phone" label="Phone number *" placeholder="+234 800 555 0178" type="tel" required wide />
    </div>
    <p className="checkout-helper">We’ll only use these details for your order and delivery updates.</p>
  </section>;
}

function Field({ id, label, placeholder, type = 'text', required = false, wide = false }: { id: string; label: string; placeholder: string; type?: string; required?: boolean; wide?: boolean }) {
  return <label className={wide ? 'checkout-field checkout-field-wide' : 'checkout-field'} htmlFor={id}>{label}<input id={id} name={id} type={type} placeholder={placeholder} required={required} autoComplete={id} /></label>;
}

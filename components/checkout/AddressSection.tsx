import type { Fulfillment } from './FulfillmentSection';

export default function AddressSection({ fulfillment }: { fulfillment: Fulfillment }) {
  if (fulfillment !== 'Delivery') return <section className="checkout-section checkout-address-note"><h2>03 · {fulfillment === 'Pickup' ? 'PICKUP DETAILS' : 'TABLE DETAILS'}</h2>
    <p>{fulfillment === 'Pickup' ? 'Pick up your order at 14 Aminu Kano Crescent, Wuse 2, Abuja.' : 'We’ll confirm your table details when you arrive.'}</p></section>;
  return <section className="checkout-section">
    <h2>03 · WHERE ARE WE HEADING?</h2>
    <div className="checkout-fields checkout-two-columns">
      <Field id="street" label="Street address *" placeholder="24 Fola Osibo Street" required wide />
      <Field id="landmark" label="Apartment / landmark · Optional" placeholder="Flat 2 · blue gate opposite the pharmacy" wide />
      <Field id="area" label="Area *" placeholder="Lekki Phase 1" required />
      <Field id="city" label="City / State *" placeholder="Lagos, Lagos" required />
      <Field id="instructions" label="Delivery instructions · Optional" placeholder="Please call when you arrive." wide />
    </div>
  </section>;
}

function Field({ id, label, placeholder, required = false, wide = false }: { id: string; label: string; placeholder: string; required?: boolean; wide?: boolean }) {
  return <label className={wide ? 'checkout-field checkout-field-wide' : 'checkout-field'} htmlFor={id}>{label}<input id={id} name={id} placeholder={placeholder} required={required} autoComplete={id} /></label>;
}

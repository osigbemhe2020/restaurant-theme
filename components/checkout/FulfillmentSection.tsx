export type Fulfillment = 'Delivery' | 'Pickup' | 'Dine-in';

export default function FulfillmentSection({ value, onChange }: { value: Fulfillment; onChange: (value: Fulfillment) => void }) {
  return <section className="checkout-section">
    <h2>01 · HOW WOULD YOU LIKE IT?</h2>
    <div className="checkout-pills" role="group" aria-label="Fulfillment method">{(['Delivery', 'Pickup', 'Dine-in'] as const).map((method) =>
      <button key={method} type="button" aria-pressed={value === method} onClick={() => onChange(method)} className={value === method ? 'checkout-pill checkout-pill-active' : 'checkout-pill'}>{method}</button>)}</div>
    <div className="checkout-delivery-callout"><strong>{value === 'Delivery' ? 'A little joy, in 35–50 min.' : value === 'Pickup' ? 'A little joy, ready for pickup.' : 'A little joy, waiting at your table.'}</strong>
      <p>{value === 'Delivery' ? 'Delivering in Lekki Phase 1 · ₦1,500 delivery fee · Order for now.' : value === 'Pickup' ? 'Pick up at our Lekki kitchen · Usually ready in 20–30 min.' : 'Dine in with us · We’ll have your table ready.'}</p></div>
  </section>;
}

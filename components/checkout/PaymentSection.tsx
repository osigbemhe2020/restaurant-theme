'use client';

export type PaymentMethod = 'Card' | 'Bank transfer' | 'Pay on delivery';

export default function PaymentSection({ value, onChange }: { value: PaymentMethod; onChange: (value: PaymentMethod) => void }) {
  return <section className="checkout-section checkout-payment-section">
    <h2>04 · PAYMENT</h2>
    <div className="checkout-pills" role="group" aria-label="Payment method">{(['Card', 'Bank transfer', 'Pay on delivery'] as const).map((method) =>
      <button key={method} type="button" aria-pressed={value === method} onClick={() => onChange(method)} className={value === method ? 'checkout-pill checkout-pill-active' : 'checkout-pill'}>{method}</button>)}</div>
    <div className="checkout-payment-panel">
      <p>{value} · Visual preview</p>
      {value === 'Card' && <>
        <label className="checkout-field" htmlFor="card-number">Card number<input id="card-number" placeholder="••••  ••••  ••••  4242" autoComplete="off" /></label>
        <div className="checkout-fields checkout-two-columns">
          <label className="checkout-field" htmlFor="expiry">Expiry date<input id="expiry" placeholder="MM / YY" autoComplete="off" /></label>
          <label className="checkout-field" htmlFor="security-code">Security code<input id="security-code" placeholder="•••" autoComplete="off" /></label>
        </div>
      </>}
      {value === 'Bank transfer' && <p className="checkout-payment-note">Transfer details will appear here when online ordering is connected.</p>}
      {value === 'Pay on delivery' && <p className="checkout-payment-note">Pay the rider when your order arrives. Cash or transfer.</p>}
      <p className="checkout-payment-note">No payment provider is connected. Do not enter real card details. This is a visual state for the ordering template.</p>
    </div>
  </section>;
}

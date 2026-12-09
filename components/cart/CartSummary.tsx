import Link from 'next/link';

export default function CartSummary({ subtotal, itemCount, fulfillment, buttonLabel = 'Checkout →', onCheckout, items, checkoutHref, title = 'Your good things', receiptNote, showAction = true }: {
  subtotal: number; itemCount: number; fulfillment: string; buttonLabel?: string; onCheckout?: () => void;
  items?: readonly { name: string; detail: string; quantity: number; price?: string }[]; checkoutHref?: string;
  title?: string; receiptNote?: string; showAction?: boolean;
}) {
  const delivery = itemCount && fulfillment === 'Delivery' ? 1500 : 0;
  return (
    <aside className="cart-summary">
      <h2>{title}</h2>
      <div className="cart-summary-items">{items?.length ? items.map((item) => <p key={item.name}>{item.quantity} × {item.name}{item.price ? ` · ${item.price}` : ''}<br />{item.detail}</p>) : itemCount ? `${itemCount} items in your bag` : 'Your bag is empty'}</div>
      <dl>
        <div><dt>Subtotal</dt><dd>₦{subtotal.toLocaleString()}</dd></div>
        <div><dt>{fulfillment === 'Delivery' ? 'Delivery · Lekki Phase 1' : fulfillment}</dt><dd>{delivery ? `₦${delivery.toLocaleString()}` : 'Free'}</dd></div>
        <div><dt>Tax</dt><dd>Included</dd></div>
        <div className="cart-total"><dt>Total</dt><dd>₦{(subtotal + delivery).toLocaleString()}</dd></div>
      </dl>
      {showAction && (checkoutHref ? <Link className="cart-summary-action" href={checkoutHref}>{buttonLabel}</Link>
        : <button type={onCheckout || buttonLabel !== 'Checkout →' ? 'submit' : 'button'} onClick={onCheckout} disabled={!itemCount}>{buttonLabel}</button>)}
      <p className="cart-summary-help">{receiptNote ?? 'Visual ordering preview only. No order is sent and no payment is taken.'}</p>
    </aside>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import CartSummary from './CartSummary';
import CartExtras from './CartExtras';
import { useCartStore, selectSubtotal, selectItemCount, type CartItem } from '@/store/useCartStore';

export default function CartContents() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const changeQuantity = useCartStore((s) => s.changeQuantity);
  const subtotal = useCartStore(selectSubtotal);
  const itemCount = useCartStore(selectItemCount);

  const [fulfillment, setFulfillment] = useState('Delivery');
  const [promo, setPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState('');
  const [note, setNote] = useState('');

  return (
    <>
      <section className="cart-main" aria-label="Your shopping cart">
        <div className="cart-items-column">
          <Fulfillment value={fulfillment} onChange={setFulfillment} />
          <p className="cart-delivery-note">
            {fulfillment} to Lekki Phase 1 · 35–50 min · ₦1,500 delivery fee. Change your address at checkout.
          </p>
          {items.length ? (
            <div className="cart-item-list">
              {items.map((item) => (
                <CartRow
                  key={item.id}
                  item={item}
                  onQuantity={changeQuantity}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </div>
          ) : (
            <p className="cart-empty">Your bag is empty. Find something delicious on the menu.</p>
          )}
          <label className="cart-note-label" htmlFor="kitchen-note">
            A note for the kitchen · Optional
          </label>
          <textarea
            id="kitchen-note"
            className="cart-note-input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Please pack cutlery for two."
            rows={2}
          />
          <Link className="cart-continue" href="/menu">Keep exploring the menu</Link>
        </div>
        <CartSummary
          subtotal={subtotal}
          itemCount={itemCount}
          fulfillment={fulfillment}
          checkoutHref="/checkout"
        />
        <PromoCode
          value={promo}
          onChange={setPromo}
          message={promoMessage}
          onApply={() =>
            setPromoMessage(promo.trim() ? 'That code could not be applied.' : 'Enter a code to apply.')
          }
        />
      </section>
      <CartExtras />
    </>
  );
}

function Fulfillment({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="cart-fulfillment" role="group" aria-label="Choose order type">
      {['Delivery', 'Pickup', 'Dine-in'].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={value === option ? 'cart-option cart-option-active' : 'cart-option'}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function CartRow({
  item,
  onQuantity,
  onRemove,
}: {
  item: CartItem;
  onQuantity: (id: string, amount: number) => void;
  onRemove: () => void;
}) {
  return (
    <article className="cart-item">
      <Image src={item.image} alt={item.name} width={144} height={144} className="cart-item-image" />
      <div className="cart-item-info">
        <h2>{item.name}</h2>
        <p>{item.detail}</p>
        <p className="cart-item-availability">₦{item.unitPrice.toLocaleString()} each · Available</p>
        <div className="cart-item-actions">
          <Link href="/menu">Edit options</Link>
          <button type="button" onClick={onRemove}>Remove</button>
        </div>
      </div>
      <div className="cart-item-controls">
        <strong>₦{(item.unitPrice * item.quantity).toLocaleString()}</strong>
        <div className="cart-quantity" aria-label={`${item.name} quantity`}>
          <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onQuantity(item.id, -1)}>−</button>
          <span>{item.quantity}</span>
          <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onQuantity(item.id, 1)}>+</button>
        </div>
      </div>
    </article>
  );
}

function PromoCode({
  value,
  onChange,
  message,
  onApply,
}: {
  value: string;
  onChange: (v: string) => void;
  message: string;
  onApply: () => void;
}) {
  return (
    <div className="cart-promo">
      <label htmlFor="promo-code">Have a little treat code?</label>
      <input
        id="promo-code"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter code"
      />
      <button type="button" onClick={onApply}>Apply code</button>
      {message && <p role="status">{message}</p>}
      <small>All prices include tax. Allergies? Please call the kitchen before completing your order.</small>
    </div>
  );
}

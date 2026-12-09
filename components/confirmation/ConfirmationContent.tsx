"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CartSummary from "@/components/cart/CartSummary";
import { useOrderStore } from "@/store/useOrderStore";
import ConfirmationHero from "./ConfirmationHero";
import OrderDetails from "./OrderDetails";

export default function ConfirmationContent() {
  const order = useOrderStore((state) => state.order);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void (async () => {
      await useOrderStore.persist.rehydrate();
      setHydrated(true);
    })();
  }, []);

  if (!hydrated) return <p className="confirmation-loading" role="status">Loading your order…</p>;
  if (!order) return <>
    <ConfirmationHero />
    <section className="confirmation-empty">
      <h2>We couldn’t find an order for this session.</h2>
      <p>Place your order at checkout to see its confirmation details here.</p>
      <Link href="/menu" className="landing-button-primary">Back to the menu →</Link>
    </section>
  </>;

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const receiptItems = order.items.map((item) => ({
    name: item.name,
    detail: item.detail,
    quantity: item.quantity,
    price: `₦${item.unitPrice.toLocaleString()}`,
  }));

  return <>
    <ConfirmationHero order={order} />
    <section className="confirmation-layout">
      <div className="confirmation-main">
        <OrderDetails />
        <nav className="confirmation-actions" aria-label="Next actions">
          <Link href="/menu" className="landing-button-primary">Back to the menu →</Link>
          <a href="#receipt" className="landing-button-secondary">View order summary</a>
        </nav>
      </div>
      <div id="receipt" className="confirmation-receipt">
        <CartSummary subtotal={order.subtotal} itemCount={itemCount} fulfillment={order.fulfillment}
          title="Your happy little receipt." items={receiptItems} showAction={false}
          receiptNote={`Order ${order.reference} · Confirmation sent to ${order.customer.email}`} />
      </div>
    </section>
  </>;
}

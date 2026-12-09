"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import CartSummary from "@/components/cart/CartSummary";
import { useCartStore, selectSubtotal, selectItemCount } from "@/store/useCartStore";
import { useOrderStore, type OrderDetails } from "@/store/useOrderStore";
import AddressSection from "./AddressSection";
import CustomerCare from "./CustomerCare";
import CustomerDetailsSection from "./CustomerDetailsSection";
import FulfillmentSection, { type Fulfillment } from "./FulfillmentSection";
import PaymentSection, { type PaymentMethod } from "./PaymentSection";

export default function CheckoutFlow() {
  const [fulfillment, setFulfillment] = useState<Fulfillment>("Delivery");
  const [payment, setPayment] = useState<PaymentMethod>("Card");
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore(selectSubtotal);
  const itemCount = useCartStore(selectItemCount);
  const saveOrder = useOrderStore((s) => s.setOrder);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const deliveryFee = fulfillment === "Delivery" && itemCount > 0 ? 1500 : 0;
    const order: OrderDetails = {
      reference: `PC-${Date.now().toString().slice(-6)}`,
      placedAt: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
      customer: {
        firstName: String(formData.get("first-name") ?? ""),
        lastName: String(formData.get("last-name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
      },
      fulfillment,
      address: {
        street: String(formData.get("street") ?? ""),
        landmark: String(formData.get("landmark") ?? ""),
        area: String(formData.get("area") ?? ""),
        city: String(formData.get("city") ?? ""),
        instructions: String(formData.get("instructions") ?? ""),
      },
      payment,
      items: [...items],
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
    saveOrder(order);
    clearCart();
    router.push("/order-confirmation");
  };

  return <form className="checkout-layout" onSubmit={handleSubmit}>
    <div className="checkout-form-column">
      <FulfillmentSection value={fulfillment} onChange={setFulfillment} />
      <CustomerDetailsSection />
      <AddressSection fulfillment={fulfillment} />
      <PaymentSection value={payment} onChange={setPayment} />
      <label className="checkout-terms"><input type="checkbox" required /> <span>I’ve checked my order and agree to the terms of service and privacy policy. All prices include tax.</span></label>
    </div>
    <div className="checkout-sidebar">
      <CartSummary subtotal={subtotal} itemCount={itemCount} fulfillment={fulfillment} buttonLabel={`Preview order · ₦${(subtotal + (fulfillment === "Delivery" ? 1500 : 0)).toLocaleString()} →`} items={items} />
      <Link href="/cart" className="checkout-back-desktop">← Back to bag</Link>
      <CustomerCare />
    </div>
  </form>;
}

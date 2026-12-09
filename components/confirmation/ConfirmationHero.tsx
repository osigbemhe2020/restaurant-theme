import type { OrderDetails } from "@/store/useOrderStore";

export default function ConfirmationHero({ order }: { order?: OrderDetails | null } = {}) {
  return <header className="confirmation-hero">
    <span className="confirmation-check" aria-label="Order confirmation">✓</span>
    <p>{order ? `ORDER ${order.reference} · CONFIRMATION` : "ORDER CONFIRMATION"}</p>
    <h1>Good things are on their way.</h1>
    <p className="confirmation-thanks">{order ? `Thanks, ${order.customer.firstName}. Your order details are below.` : "Your order confirmation will appear here after checkout."}</p>
    <p className="confirmation-disclaimer">Visual state only · No payment taken</p>
  </header>;
}

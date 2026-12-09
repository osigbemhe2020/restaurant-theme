import OrderProgress from "./OrderProgress";
import { useOrderStore } from "@/store/useOrderStore";

export default function OrderDetails() {
  const order = useOrderStore((state) => state.order);
  if (!order) return null;

  const fullName = `${order.customer.firstName} ${order.customer.lastName}`.trim();
  const address = [order.address.street, order.address.landmark, order.address.area, order.address.city].filter(Boolean);
  const fulfillmentTitle = order.fulfillment === "Delivery" ? "DELIVERING TO" : order.fulfillment === "Pickup" ? "PICKUP ORDER FOR" : "DINE-IN ORDER FOR";

  return <section className="confirmation-details">
    <div className="confirmation-delivery-heading">
      <h2>{order.fulfillment === "Delivery" ? "A little joy, in 35–50 min." : order.fulfillment === "Pickup" ? "Your order is getting ready for pickup." : "Your order is ready for your table."}</h2>
      <p>Order {order.reference} · Placed today at {order.placedAt}.</p>
    </div>
    <OrderProgress />
    <div className="confirmation-info-grid">
      <div>
        <h3>{fulfillmentTitle}</h3>
        <p>{fullName}<br />{order.customer.phone}<br />
          {order.fulfillment === "Delivery" && address.map((line) => <span key={line}>{line}<br /></span>)}
        </p>
      </div>
      <div><h3>PAYMENT METHOD</h3><p>{order.payment}<br />Total ₦{order.total.toLocaleString()} · Tax included<br />No payment taken.</p></div>
    </div>
    {order.fulfillment === "Delivery" && order.address.instructions && <p className="confirmation-notes">Delivery note: {order.address.instructions}</p>}
  </section>;
}

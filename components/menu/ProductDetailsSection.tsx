export default function ProductDetailsSection() {
  return (
    <section className="product-details">
      <h2 className="details-heading">The delicious details.</h2>

      <div className="details-columns">
        <div className="detail-block">
          <h3 className="detail-heading">What's inside</h3>
          <p className="detail-description">
            Smoky jollof rice, chargrilled chicken thigh, fried plantain, herb slaw.
          </p>
        </div>

        <div className="detail-block">
          <h3 className="detail-heading">Made for one hungry person</h3>
          <p className="detail-description">
            Our bowls are perfectly portioned for one hungry person, but we won't tell if you share.
          </p>
        </div>

        <div className="detail-block">
          <h3 className="detail-heading">Good to know</h3>
          <p className="detail-description">
            Made fresh to order, please give us 15-20 minutes to prepare your order.
          </p>
        </div>
      </div>
    </section>
  );
}

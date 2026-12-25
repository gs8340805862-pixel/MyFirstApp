export default function OrderConfirmation({ order, onShop }) {
  if (!order) return null;

  return (
    <section className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-check">✓</div>
        <span className="eyebrow">THAT'S A WRAP</span>
        <h1>Your good things<br />are on their way!</h1>
        <p className="confirmation-intro">Thanks, {order.customer.name}. Your sample order has been placed successfully.</p>
        <div className="order-id">SAMPLE ORDER ID <strong>{order.id}</strong></div>
        <div className="confirmation-details">
          <div><span>Delivering to</span><strong>{order.customer.address}, {order.customer.pincode}</strong></div>
          <div><span>Items</span><strong>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</strong></div>
          <div><span>Total (sample)</span><strong>₹{order.total}</strong></div>
        </div>
        <p className="confirmation-footnote">This is a demo confirmation. No real order was submitted and no payment was taken.</p>
        <button className="button button-dark" onClick={onShop}>Back to the good stuff <span aria-hidden="true">↗</span></button>
      </div>
    </section>
  );
}

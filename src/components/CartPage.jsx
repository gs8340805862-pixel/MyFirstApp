import { getProductImage } from "../data/products.js";

export default function CartPage({ cart, onChangeQuantity, onRemove, onContinue, onShop }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    return (
      <section className="page-section cart-page">
        <div className="page-heading"><span className="eyebrow">YOUR LITTLE BASKET</span><h1>Your cart</h1></div>
        <div className="empty-cart">
          <div className="empty-cart-icon">🧺</div>
          <h2>Your basket is taking a breather</h2>
          <p>Fill it with something lovely. Fresh picks are just around the corner.</p>
          <button className="button button-dark" onClick={onShop}>Explore the shop <span aria-hidden="true">↗</span></button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section cart-page">
      <div className="page-heading"><span className="eyebrow">YOUR LITTLE BASKET</span><h1>Your cart <span className="heading-count">({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span></h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={getProductImage(item.image, 220)} alt="" />
              <div className="cart-item-info">
                <span className="product-category">{item.category}</span>
                <h3>{item.name}</h3>
                <span className="cart-unit">₹{item.price} / {item.unit}</span>
                <button className="remove-link" onClick={() => onRemove(item.id)}>Remove</button>
              </div>
              <div className="cart-item-controls">
                <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
                  <button onClick={() => onChangeQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onChangeQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
                </div>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            </article>
          ))}
          <button className="continue-shopping" onClick={onShop}>← Keep exploring</button>
        </div>
        <aside className="order-card">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summary-line"><span>Delivery</span><span>{delivery === 0 ? <span className="free-label">Free</span> : `₹${delivery}`}</span></div>
          {subtotal < 499 && <p className="shipping-hint">Add ₹{499 - subtotal} more for free delivery.</p>}
          <div className="summary-total"><strong>Total</strong><strong>₹{total}</strong></div>
          <button className="button button-dark button-full" onClick={onContinue}>Continue to checkout <span aria-hidden="true">→</span></button>
          <p className="demo-caption">Demo checkout only · No payment is collected</p>
        </aside>
      </div>
    </section>
  );
}

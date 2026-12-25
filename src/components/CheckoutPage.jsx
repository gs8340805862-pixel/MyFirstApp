import { useState } from "react";

const initialForm = { name: "", mobile: "", address: "", pincode: "" };

export default function CheckoutPage({ cart, onBack, onPlaceOrder }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal >= 499 ? 0 : 40;

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) nextErrors.mobile = "Enter a valid 10-digit mobile number.";
    if (form.address.trim().length < 8) nextErrors.address = "Please enter a complete delivery address.";
    if (!/^\d{6}$/.test(form.pincode.trim())) nextErrors.pincode = "Enter a valid 6-digit pincode.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onPlaceOrder({ ...form, name: form.name.trim(), address: form.address.trim() });
    }
  }

  return (
    <section className="page-section checkout-page">
      <div className="page-heading"><span className="eyebrow">ALMOST AT YOUR DOOR</span><h1>Delivery details</h1><p>Just the basics so we know where to bring your good things.</p></div>
      <div className="checkout-layout">
        <form id="checkout-form" className="checkout-form" onSubmit={submit} noValidate>
          <div className="demo-notice"><span>ⓘ</span><p><strong>Demo store:</strong> please use made-up details. This form is for demonstration only; nothing is sent to a server or saved.</p></div>
          <div className="form-grid">
            <label className="form-field full-field">Your name
              <input name="name" value={form.name} onChange={updateField} autoComplete="name" placeholder="e.g. Alex Green" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
              {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
            </label>
            <label className="form-field full-field">Mobile number
              <div className="phone-input"><span>+91</span><input name="mobile" type="tel" inputMode="numeric" value={form.mobile} onChange={updateField} autoComplete="tel-national" placeholder="10-digit number" aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? "mobile-error" : undefined} /></div>
              {errors.mobile && <span className="field-error" id="mobile-error">{errors.mobile}</span>}
            </label>
            <label className="form-field full-field">Delivery address
              <textarea name="address" value={form.address} onChange={updateField} autoComplete="street-address" rows="3" placeholder="House / flat, street, area" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "address-error" : undefined} />
              {errors.address && <span className="field-error" id="address-error">{errors.address}</span>}
            </label>
            <label className="form-field">Pincode
              <input name="pincode" inputMode="numeric" value={form.pincode} onChange={updateField} autoComplete="postal-code" placeholder="6-digit pincode" aria-invalid={Boolean(errors.pincode)} aria-describedby={errors.pincode ? "pincode-error" : undefined} />
              {errors.pincode && <span className="field-error" id="pincode-error">{errors.pincode}</span>}
            </label>
          </div>
          <button type="button" className="continue-shopping" onClick={onBack}>← Back to cart</button>
        </form>

        <aside className="order-card checkout-summary">
          <h2>Your order</h2>
          <div className="checkout-items">
            {cart.map((item) => <div className="checkout-item" key={item.id}><span>{item.name} <small>× {item.quantity}</small></span><strong>₹{item.price * item.quantity}</strong></div>)}
          </div>
          <div className="summary-line"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summary-line"><span>Delivery</span><span>{delivery === 0 ? <span className="free-label">Free</span> : `₹${delivery}`}</span></div>
          <div className="summary-total"><strong>Total</strong><strong>₹{subtotal + delivery}</strong></div>
          <button className="button button-dark button-full" type="submit" form="checkout-form">Place demo order <span aria-hidden="true">→</span></button>
          <p className="demo-caption">No payment required or collected</p>
        </aside>
      </div>
    </section>
  );
}

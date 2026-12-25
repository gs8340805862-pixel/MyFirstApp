export default function Hero({ onShop }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD, GOOD MOOD</div>
        <h1>Little things.<br /><span>Big fresh</span> energy.</h1>
        <p>Everyday goodness, picked with care and brought right to your door. Your happy fridge starts here.</p>
        <div className="hero-actions">
          <button className="button button-dark" onClick={onShop}>Shop fresh finds <span aria-hidden="true">↗</span></button>
          <div className="delivery-note"><span className="delivery-icon">◷</span><span>At your door in <strong>30–45 mins</strong></span></div>
        </div>
        <div className="hero-social-proof">
          <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>+</span></div>
          <span>Loved by <strong>2,000+</strong> happy homes</span>
          <span className="star-rating">★★★★★</span>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-image" role="img" aria-label="Fresh vegetables and produce" />
        <div className="hero-sticker"><span>FRESH</span><strong>every<br />single day</strong><span>✳</span></div>
        <div className="hero-caption"><span className="caption-dot" /> picked this morning</div>
      </div>
    </section>
  );
}

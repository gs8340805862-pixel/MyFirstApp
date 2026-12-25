import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, cart, onAdd, onReset }) {
  if (products.length === 0) {
    return (
      <div className="empty-results">
        <span aria-hidden="true">⌕</span>
        <h3>No fresh finds here (yet)</h3>
        <p>Try a different search or browse all of our good things.</p>
        <button className="button button-outline" onClick={onReset}>Show all products</button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
          quantity={cart.find((item) => item.id === product.id)?.quantity ?? 0}
        />
      ))}
    </div>
  );
}

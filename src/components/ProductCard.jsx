import { getProductImage } from "../data/products.js";

export default function ProductCard({ product, onAdd, quantity = 0 }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={getProductImage(product.image)}
          alt={product.name}
          loading="lazy"
        />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className={`quick-add ${quantity ? "has-item" : ""}`}
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to cart`}
          title={quantity ? `${quantity} in cart — add another` : "Add to cart"}
        >
          {quantity ? `+ ${quantity}` : "+"}
        </button>
      </div>
      <div className="product-details">
        <div className="product-category">{product.category}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <span className="product-price">₹{product.price}<small> / {product.unit}</small></span>
          <button className="add-link" onClick={() => onAdd(product)}>
            {quantity ? "Add more" : "Add to cart"} <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

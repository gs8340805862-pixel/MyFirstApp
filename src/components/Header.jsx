export default function Header({ page, onNavigate, cartCount, search, onSearch }) {
  const links = [
    { label: "Home", page: "home" },
    { label: "Products", page: "products" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("home");
        }}
        aria-label="QuickCart home"
      >
        <span className="brand-mark">q</span>
        <span>quickcart<span className="brand-dot">.</span></span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => (
          <button
            className={`nav-link ${page === link.page ? "is-active" : ""}`}
            key={link.page}
            onClick={() => onNavigate(link.page)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <label className="header-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Search products"
            placeholder="Search fresh finds..."
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            onFocus={() => page !== "products" && onNavigate("products")}
          />
          <kbd>⌘ K</kbd>
        </label>
        <button
          className={`cart-button ${page === "cart" ? "is-active" : ""}`}
          onClick={() => onNavigate("cart")}
          aria-label={`Open cart, ${cartCount} items`}
        >
          <span className="cart-icon" aria-hidden="true">▱</span>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

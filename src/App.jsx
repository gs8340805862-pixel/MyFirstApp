import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import CategoryStrip from "./components/CategoryStrip.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import CartPage from "./components/CartPage.jsx";
import CheckoutPage from "./components/CheckoutPage.jsx";
import OrderConfirmation from "./components/OrderConfirmation.jsx";
import Footer from "./components/Footer.jsx";
import { categories, products } from "./data/products.js";

function readSavedCart() {
  try {
    const raw = window.localStorage.getItem("quickcart-cart");
    const saved = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(saved)) throw new Error("Saved cart data is not a list.");
    const validItems = saved.filter((item) =>
      Number.isInteger(item.id) &&
      products.some((product) => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
    return { cart: validItems, error: "" };
  } catch {
    return { cart: [], error: "Your saved cart could not be read. You can still shop, but this session may not be saved." };
  }
}

export default function App() {
  const [savedCart] = useState(readSavedCart);
  const [cart, setCart] = useState(savedCart.cart);
  const [storageError, setStorageError] = useState(savedCart.error);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [order, setOrder] = useState(null);
  const [notice, setNotice] = useState("");
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem("quickcart-cart", JSON.stringify(cart));
      setStorageError("");
    } catch {
      setStorageError("Your cart could not be saved in this browser. It will be lost when you leave this page.");
    }
  }, [cart]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  function navigate(nextPage) {
    setNotice("");
    if (nextPage === "contact") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (nextPage === "checkout" && cart.length === 0) {
      setPage("cart");
      setNotice("Add a product to your cart before checking out.");
      return;
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your cart.`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function changeQuantity(id, quantity) {
    setCart((current) => quantity < 1
      ? current.filter((item) => item.id !== id)
      : current.map((item) => item.id === id ? { ...item, quantity } : item));
  }

  function placeOrder(customer) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = subtotal >= 499 ? 0 : 40;
    const nextOrder = {
      id: `QC-${Date.now().toString().slice(-8)}`,
      customer,
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: subtotal + delivery,
    };
    setOrder(nextOrder);
    setCart([]);
    setPage("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <div className="demo-banner"><span>✳</span> A DEMO STORE <span className="banner-divider">·</span> SAMPLE PRODUCTS & ORDERS ONLY — NO PAYMENT COLLECTED <button onClick={() => setNotice("QuickCart is a demo store. No real purchases or payments are processed.")} aria-label="About this demo">What’s this?</button></div>
      <Header page={page} onNavigate={navigate} cartCount={cartCount} search={search} onSearch={(value) => { setSearch(value); if (value) setPage("products"); }} />
      {storageError && <div className="storage-warning" role="status">{storageError}</div>}
      {notice && <div className="toast" role="status">{notice}</div>}

      <main>
        {page === "home" && (
          <>
            <Hero onShop={() => navigate("products")} />
            <section className="shop-section" id="products">
              <div className="section-heading">
                <div><span className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</span><h2>What sounds good?</h2></div>
                <button className="text-link" onClick={() => navigate("products")}>See all 12 products <span aria-hidden="true">↗</span></button>
              </div>
              <CategoryStrip categories={categories} selected={selectedCategory} onSelect={(category) => { setSelectedCategory(category); navigate("products"); }} />
              <ProductGrid products={visibleProducts.slice(0, 4)} cart={cart} onAdd={addToCart} onReset={() => { setSearch(""); setSelectedCategory("All"); }} />
            </section>
          </>
        )}
        {page === "products" && (
          <section className="shop-section products-page">
            <div className="section-heading">
              <div><span className="eyebrow">THE GOOD STUFF</span><h1>Shop all the good things</h1><p>Thoughtful everyday essentials, picked with care.</p></div>
            </div>
            <CategoryStrip categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
            <div className="results-caption">{visibleProducts.length} {visibleProducts.length === 1 ? "good thing" : "good things"} to explore</div>
            <ProductGrid products={visibleProducts} cart={cart} onAdd={addToCart} onReset={() => { setSearch(""); setSelectedCategory("All"); }} />
          </section>
        )}
        {page === "cart" && <CartPage cart={cart} onChangeQuantity={changeQuantity} onRemove={(id) => changeQuantity(id, 0)} onContinue={() => navigate("checkout")} onShop={() => navigate("products")} />}
        {page === "checkout" && <CheckoutPage cart={cart} onBack={() => navigate("cart")} onPlaceOrder={placeOrder} />}
        {page === "confirmation" && <OrderConfirmation order={order} onShop={() => navigate("products")} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

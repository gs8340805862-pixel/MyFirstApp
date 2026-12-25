export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand footer-logo" href="#home" onClick={(event) => { event.preventDefault(); onNavigate("home"); }}>
            <span className="brand-mark">q</span><span>quickcart<span className="brand-dot">.</span></span>
          </a>
          <p>Good things, delivered.<br />A little more joy in every basket.</p>
        </div>
        <div className="footer-col"><strong>Explore</strong><button onClick={() => onNavigate("products")}>All products</button><button onClick={() => onNavigate("home")}>Our story</button></div>
        <div className="footer-col"><strong>Here to help</strong><a href="mailto:hello@quickcart.example">Get in touch</a><span>Every day, 9am–8pm</span></div>
        <div className="footer-newsletter"><strong>A little good in your inbox</strong><p>Fresh picks, seasonal recipes & happy things.</p><a href="mailto:hello@quickcart.example?subject=QuickCart%20updates">Say hello <span aria-hidden="true">↗</span></a></div>
      </div>
      <div className="footer-bottom"><span>© 2025 QuickCart. Made for demo purposes.</span><span>Sample store · No real orders or payments</span></div>
    </footer>
  );
}

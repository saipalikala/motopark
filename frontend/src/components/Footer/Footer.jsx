import "./Footer.css";
import Logo from "@/assets/logo-white.png";

const Footer = () => {
  return (
    <footer className="lux-footer">
      <div className="footer-container">

        {/* LEFT — BRAND */}
        <div className="footer-brand">
          <img src={Logo} alt="MotoPark" />
          <p className="brand-tagline">
            Engineered riding gear for those who demand more.
          </p>
          <span className="brand-copy">
            © {new Date().getFullYear()} MotoPark. All rights reserved.
          </span>
        </div>

        {/* RIGHT — LINKS */}
        <div className="footer-links">

          <div className="footer-col">
            <h4>Products</h4>
            <a href="/helmets">Helmets</a>
            <a href="/jackets">Jackets</a>
            <a href="/gloves">Gloves</a>
            <a href="/luggage">Luggage</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="/contact">Contact Us</a>
            <a href="/shipping">Shipping & Returns</a>
            <a href="/warranty">Warranty</a>
            <a href="/faq">FAQs</a>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <a href="/about">About MotoPark</a>
            <a href="/careers">Careers</a>
            <a href="/stores">Store Locator</a>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/cookies">Cookies</a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

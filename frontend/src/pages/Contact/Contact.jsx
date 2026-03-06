import { useNavigate } from "react-router-dom";
import "./Contact.css";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <section className="lux-page">
      <button className="lux-back" onClick={() => navigate("/")}>
        ← Back
      </button>

      <div className="lux-content">
        <h1>Contact MotoPark</h1>
        <p className="lux-sub">
          Real riders. Real support. Always within reach.
        </p>

        {/* CONTACT INFO */}
        <div className="contact-grid">
          <div className="contact-card">
            <h4>📍 Visit Us</h4>
            <p>
              Seethammapeta Main Rd, near Swagath Grand Hotel,<br />
              Ganesh Nagar, Madhuranagar,<br />
              Dwaraka Nagar, Visakhapatnam,<br />
              Andhra Pradesh – 530016
            </p>
          </div>

          <div className="contact-card">
            <h4>📞 Call Us</h4>
            <p>
              <a href="tel:08328031179">083280 31179</a>
            </p>
            <span>Mon – Sat · 10:00 AM – 7:00 PM</span>
          </div>
        </div>

        {/* GOOGLE MAP */}
        <div className="map-wrapper">
          <iframe
            title="MotoPark Location"
            src="https://www.google.com/maps?q=Seethammapeta%20Main%20Rd%20Visakhapatnam&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form">
          <h3>Send us a message</h3>

          <input required placeholder="Your Name" />
          <input required type="email" placeholder="Your Email" />
          <textarea required placeholder="Your Message" rows="4" />

          <button type="submit">Send Message</button>
        </form>

        {/* FAQ */}
        <div className="faq-section">
          <h3>Frequently Asked Questions</h3>

          <details>
            <summary>Do you offer cash on delivery?</summary>
            <p>Yes, COD is available on selected products.</p>
          </details>

          <details>
            <summary>Are payments secure?</summary>
            <p>Absolutely. All payments are SSL encrypted.</p>
          </details>

          <details>
            <summary>What is your return policy?</summary>
            <p>Returns are accepted within 7 days of delivery.</p>
          </details>
        </div>

        {/* WHATSAPP */}
        <a
          href="https://wa.me/918328031179"
          className="whatsapp-float"
          target="_blank"
          rel="noreferrer"
        >
          💬 Chat on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Contact;

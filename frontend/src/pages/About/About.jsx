import { useNavigate } from "react-router-dom";
import "./About.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <section className="lux-page">
      <button className="lux-back" onClick={() => navigate("/")}>
        ← Back
      </button>

      <div className="lux-content">
        <h1>About MotoPark</h1>
        <p className="lux-sub">Premium Riding Gear. Built on Trust.</p>

        <p>
          MotoPark is a premium motorcycle gear destination based in
          Visakhapatnam, dedicated to riders who value safety, performance,
          and refined design. We curate high-quality helmets, jackets, gloves,
          and riding accessories from trusted brands.
        </p>

        <p>
          Our mission is simple — to empower riders with reliable, stylish,
          and performance-driven gear while delivering a seamless shopping
          experience across all devices.
        </p>

        <div className="lux-highlight">
          <h3>Why Riders Trust Us</h3>
          <ul>
            <li>✔ Curated premium brands</li>
            <li>✔ Secure payments & data protection</li>
            <li>✔ Mobile-first, user-friendly experience</li>
            <li>✔ Transparent policies & real support</li>
          </ul>
        </div>

        <div className="lux-cta">
          <button onClick={() => navigate("/")}>
            Explore Premium Gear
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;

import { useEffect, useState } from "react";
import "./OfferBar.css";

const offers = [
  "🔥 Flat 20% OFF on Riding Gear",
  "🚚 Free Shipping Above ₹999",
  "⚡ Limited Stock – Order Now",
];

const OfferBar = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % offers.length),
      2500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="offer-bar">
      <p>{offers[index]}</p>
    </div>
  );
};

export default OfferBar;

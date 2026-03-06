import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCarousel } from "@/context/CarouselContext";
import "./PremiumCarousel.css";

const PremiumCarousel = () => {
  const { slides } = useCarousel();
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  if (!slides.length) return null;

  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

  const slide = slides[index];

  return (
    <section className="premium-hero">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="hero-slide"
          style={{ backgroundImage: `url(${slide.image})` }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-overlay">
            <div className="hero-content">
              <h2>{slide.title}</h2>
              <p>{slide.subtitle}</p>

              <button onClick={() => navigate(slide.route)}>
                Explore
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button className="hero-arrow left" onClick={prevSlide}>
        ‹
      </button>

      <button className="hero-arrow right" onClick={nextSlide}>
        ›
      </button>
    </section>
  );
};

export default PremiumCarousel;
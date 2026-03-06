import "./BrandCollab.css";
import brandImg from "@/assets/BrandCollab.png";

const BrandCollab = () => {
  // Create a row of brand cards
  const brandRow = Array.from({ length: 6 }).map((_, j) => (
    <div className="brand-card" key={j}>
      <img src={brandImg} alt="Brand Partner" />
    </div>
  ));

  return (
    <section className="brand-collab">
      <div className="brand-track">
        {/* Duplicate rows enough times for seamless loop */}
        {[...Array(3)].map((_, i) => (
          <div className="brand-row" key={i}>
            {brandRow}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandCollab;

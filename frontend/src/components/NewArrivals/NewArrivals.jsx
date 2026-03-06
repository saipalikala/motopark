import { useNavigate } from "react-router-dom";
import { useProducts } from "@/context/ProductContext";
import "./NewArrivals.css";

const NewArrivals = () => {
  const navigate = useNavigate();
  const { products } = useProducts();

  const items = products
    .filter((p) => {
      if (!p.createdAt) return false;

      const days = 7;
      const diff =
        Date.now() -
        new Date(p.createdAt).getTime();

      return diff <
        days * 24 * 60 * 60 * 1000;
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 8);

  if (!items.length) return null;

  const loopItems = [...items, ...items];

  return (
    <section className="new-arrivals">
      <header className="new-arrivals-header">
        <h2>New Arrivals</h2>
        <p>
          Freshly dropped gear. Crafted for serious riders.
        </p>
      </header>

      <div className="arr-marquee">
        <div className="arr-track">
          {loopItems.map((item, i) => (
            <article
              key={`${item.id}-${i}`}
              className="arr-card"
            >
              <div
                className="arr-image"
                onClick={() =>
                  navigate(`/${item.category}`)
                }
              >
                <img
                  src={
                    item.images?.[0] ||
                    "/placeholder.png"
                  }
                  alt={item.name}
                />
              </div>

              <div className="arr-info">
                <h4>{item.name}</h4>
                <span>₹{item.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
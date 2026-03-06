import { useRef, useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useProducts } from "@/context/ProductContext";
import "./ShopByCategory.css";

const TABS = [
  { key: "helmets", label: "HELMETS" },
  { key: "jackets", label: "JACKETS" },
  { key: "gloves", label: "GLOVES" },
  { key: "luggage", label: "LUGGAGE" },
];

const ShopByCategory = () => {
  const [active, setActive] = useState("helmets");
  const [sortBy, setSortBy] = useState("recent");
  const [visibleCount, setVisibleCount] = useState(6);

  const railRef = useRef(null);

  const { products } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const navigate = useNavigate();

  /* ================= NEW PRODUCT CHECK ================= */

  const isNewProduct = (createdAt) => {
    if (!createdAt) return false;
    const diff = Date.now() - new Date(createdAt).getTime();
    return diff < 7 * 24 * 60 * 60 * 1000;
  };

  /* ================= FILTER + SORT ================= */

  const items = useMemo(() => {
    let filtered = [...products].filter((p) => p.category === active);
    if (sortBy === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "recent") {
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    return filtered;
  }, [products, active, sortBy]);

  /* ================= HORIZONTAL SCROLL ================= */

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const handleScroll = (direction) => {
    if (!railRef.current) return;

    railRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="shop-category">
      {/* ================= HEADER ================= */}
      <header className="shop-header">
        <div className="shop-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`shop-tab ${
                active === tab.key ? "active" : ""
              }`}
              onClick={() => {
                setActive(tab.key);
                setVisibleCount(6);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="recent">Newest</option>
          <option value="priceLow">
            Price: Low → High
          </option>
          <option value="priceHigh">
            Price: High → Low
          </option>
        </select>
      </header>

      {/* ================= PRODUCT RAIL ================= */}

      <div className="shop-rail-wrapper">
        <button
          className="scroll-btn left"
          onClick={() => handleScroll("left")}
        >
          ‹
        </button>

        <div className="shop-rail" ref={railRef}>
          {items.slice(0, visibleCount).map((item) => (
            <div className="shop-card" key={item.id}>
              
              {/* NEW BADGE */}
              {isNewProduct(item.createdAt) && (
                <span className="new-badge">NEW</span>
              )}

              {/* STOCK BADGE */}
              {item.stock === 0 && (
                <span className="stock-badge">
                  OUT OF STOCK
                </span>
              )}

              {/* WISHLIST */}
              <button
                className={`wish-btn ${
                  isWishlisted(item.id) ? "active" : ""
                }`}
                onClick={() => {
                  if (isWishlisted(item.id)) {
                    removeFromWishlist(item.id);
                  } else {
                    addToWishlist(item);
                  }
                }}
              >
                ❤
              </button>

              {/* IMAGE */}
       <img
  src={
    item.image ||
    item.images?.[0] ||
    "/placeholder.png"
  }
  alt={item.name}
  loading="lazy"
  style={{ cursor: "pointer" }}
  onClick={() => navigate(`/product/${item.id}`)}
/>

              <h4>{item.name}</h4>

              <div className="price-row">
                <strong>₹{item.price}</strong>
              </div>

              {/* ACTIONS */}
              <div className="card-actions">
                <button
                  className="action-btn add-cart"
                  disabled={item.stock === 0}
                  onClick={() => addToCart(item)}
                >
                  {item.stock === 0
                    ? "Unavailable"
                    : "Add to Cart"}
                </button>

                <button
                  className="action-btn buy-now"
                  disabled={item.stock === 0}
                  onClick={() =>
                    navigate("/BuyNow", {
                      state: item,
                    })
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <p className="empty-state">
              No products found
            </p>
          )}
        </div>

        <button
          className="scroll-btn right"
          onClick={() => handleScroll("right")}
        >
          ›
        </button>
      </div>

      {/* LOAD MORE */}
      {visibleCount < items.length && (
        <div style={{ textAlign: "center" }}>
          <button
            className="load-more"
            onClick={() =>
              setVisibleCount((prev) => prev + 6)
            }
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
};

export default ShopByCategory;
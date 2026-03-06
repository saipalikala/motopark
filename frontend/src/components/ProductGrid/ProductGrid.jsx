import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context";
import { useWishlist } from "@/context/WishlistContext";
import { useProducts } from "@/context/ProductContext";
import { useNavigate } from "react-router-dom";

import "./ProductGrid.css";

const ProductGrid = ({
  title,
  subtitle,
  category, // 👈 required
  brand: externalBrand,
  setBrand: externalSetBrand,
  price: externalPrice,
  setPrice: externalSetPrice,
}) => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [localBrand, setLocalBrand] = useState("ALL");
  const [localPrice, setLocalPrice] = useState(20000);
  const [addedId, setAddedId] = useState(null);

  const brand = externalBrand ?? localBrand;
  const setBrand = externalSetBrand ?? setLocalBrand;

  const price = externalPrice ?? localPrice;
  const setPrice = externalSetPrice ?? setLocalPrice;

  /* ================= AVAILABLE BRANDS ================= */

  const BRANDS = useMemo(() => {
    const categoryProducts = products.filter(
      (p) =>
        p.category?.toLowerCase() ===
        category?.toLowerCase()
    );

    return [
      "ALL",
      ...new Set(
        categoryProducts
          .map((p) => p.brand)
          .filter(Boolean)
      ),
    ];
  }, [products, category]);

  /* ================= FILTER PRODUCTS ================= */

  const filteredProducts = useMemo(() => {
    return products
      .filter(
        (p) =>
          p.category?.toLowerCase() ===
          category?.toLowerCase()
      )
      .filter((p) => {
        const matchesBrand =
          brand === "ALL" || p.brand === brand;
        const matchesPrice = p.price <= price;
        return matchesBrand && matchesPrice;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      );
  }, [products, category, brand, price]);

  return (
    <section className="category-page">
      {/* ================= FILTER PANEL ================= */}

      <aside className="filter-panel">
        <h4>Brand</h4>

        <div className="brand-grid">
          {BRANDS.map((b) => (
            <button
              key={b}
              className={`brand-pill ${
                brand === b ? "active" : ""
              }`}
              onClick={() => setBrand(b)}
            >
              {b}
            </button>
          ))}
        </div>

        <h4>Max Price</h4>
        <input
          type="range"
          min="1000"
          max="20000"
          step="500"
          value={price}
          onChange={(e) =>
            setPrice(+e.target.value)
          }
        />
        <span>₹{price}</span>
      </aside>

      {/* ================= PRODUCTS AREA ================= */}

      <main className="products-area">
        <header className="category-hero">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>

        <AnimatePresence>
          <motion.div
            className="product-grid"
            layout
          >
            {filteredProducts.map((p) => (
              <motion.article
                key={p.id}
                className="product-card"
                layout
              >
                {/* WISHLIST */}
                <button
                  className={`wishlist-btn ${
                    isWishlisted(p.id)
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    toggleWishlist({
                      id: p.id,
                      name: p.name,
                      price: p.price,
                      image: p.images?.[0],
                    })
                  }
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <path
                      d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"
                      fill={
                        isWishlisted(p.id)
                          ? "#e60023"
                          : "none"
                      }
                      stroke="#e60023"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

<div
  className="product-image-wrapper"
  onClick={() => navigate(`/product/${p.id}`)}
>
  <img
    src={p.images?.[0] || "/placeholder.png"}
    alt={p.name}
    className="img-primary"
  />

  {p.images?.[1] && (
    <img
      src={p.images[1]}
      alt={p.name}
      className="img-hover"
    />
  )}
</div>

                <div className="product-info">
                  <h3
  style={{ cursor: "pointer" }}
  onClick={() => navigate(`/product/${p.id}`)}
>
  {p.name}
</h3>
                  <span>₹{p.price}</span>

                  <div className="product-actions">
                    <button
                      className={`add ${
                        addedId === p.id
                          ? "added"
                          : ""
                      }`}
                      onClick={() => {
                        addToCart(p);
                        setAddedId(p.id);
                        setTimeout(
                          () => setAddedId(null),
                          900
                        );
                      }}
                    >
                      {addedId === p.id
                        ? "Added ✓"
                        : "Add to Cart"}
                    </button>

                    <button
                      className="buy"
                      onClick={() => {
                        addToCart(p);
                        window.location.href =
                          "/cart";
                      }}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}

            {filteredProducts.length === 0 && (
              <p className="empty-state">
                No products found
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </section>
  );
};

export default ProductGrid;
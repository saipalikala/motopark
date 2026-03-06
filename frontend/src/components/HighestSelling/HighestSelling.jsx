import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context";
import { useProducts } from "@/context/ProductContext";
import { useWishlist } from "@/context/WishlistContext";
import { useNavigate } from "react-router-dom";
import "./HighestSelling.css";

const HighestSelling = () => {
  const { addToCart } = useCart();
  const { products } = useProducts();

  // ✅ include wishlist in destructuring
const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const navigate = useNavigate();
  const [addedId, setAddedId] = useState(null);

  // Optional debug (can remove later)

let items = products.filter((p) => p.featured);

items = items
  .sort(
    (a, b) =>
      new Date(b.createdAt) -
      new Date(a.createdAt)
  )
  .slice(0, 6);
  if (!items.length) return null;

  return (
    <section className="lux-selling">
      <div className="lux-container">

        <motion.header
          className="lux-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Crafted for the Journey</h2>
          <p>Precision. Protection. Presence.</p>
        </motion.header>

        <div className="lux-grid">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              className="lux-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
            >

              {/* Wishlist Button */}
<button
  className="wishlist-btn"
  onClick={(e) => {
    e.stopPropagation();

    if (isWishlisted(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  }}
>
  <svg
    viewBox="0 0 24 24"
    className={`heart-icon ${
      isWishlisted(item.id) ? "active pop" : ""
    }`}
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
             2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09 
             C13.09 3.81 14.76 3 16.5 3 
             19.58 3 22 5.42 22 8.5 
             c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
</button>

              {/* Product Image */}
              <div
                className="lux-image"
                onClick={() => navigate(`/product/${item.id}`)}
              >
<img
  src={
    item.image ||
    item.images?.[0] ||
    "/placeholder.png"
  }
  alt={item.name}
/>
              </div>

              <div className="lux-info">
                <h3 className="product-title">{item.name}</h3>
                <p className="price">₹{item.price}</p>

                <div className="lux-actions">
                  <button
                    className="ghost"
                    onClick={() => {
                      addToCart(item);

                      // Optional: remove from wishlist if already there
                      if (isWishlisted(item.id)) {
                        toggleWishlist(item);
                      }

                      setAddedId(item.id);
                      setTimeout(() => setAddedId(null), 1000);
                    }}
                  >
                    {addedId === item.id ? "Added" : "Add to Bag"}
                  </button>

                  <button
                    className="primary"
                    onClick={() => {
                      addToCart(item);
                      navigate("/cart");
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>

            </motion.article>
          ))}
        </div>
      </div>
      
    </section>
    
  );
};

export default HighestSelling;
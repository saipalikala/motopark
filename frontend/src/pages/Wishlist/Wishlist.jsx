import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <section className="lux-wishlist">
      <header className="wishlist-header">
        <h1>Your Wishlist</h1>
        <span>{wishlist.length} saved items</span>
      </header>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <h3>Your wishlist is empty</h3>
          <p>Save items you love for later.</p>
          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="wishlist-layout">
          <div className="wishlist-items">
            {wishlist.map((item) => (
              <div className="wishlist-card" key={item.id}>
                <img
                  src={item.image || "/placeholder.png"}
                  alt={item.name}
                />

                <div className="wishlist-info">
                  <h4>{item.name}</h4>
                  <p className="price">₹{item.price}</p>

                  <div className="wishlist-actions">
                    <button
                      className="add-cart"
                      onClick={() => {
                        addToCart(item);
                        removeFromWishlist(item.id);
                      }}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="remove"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Wishlist;
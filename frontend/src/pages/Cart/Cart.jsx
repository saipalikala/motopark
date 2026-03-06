import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const { addToWishlist, isWishlisted } = useWishlist();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + tax + shipping;

  return (
    <section className="lux-cart">
      <header className="cart-header">
        <h1>Your Cart</h1>
        <span>
          {cart.reduce((sum, item) => sum + item.quantity, 0)} premium items
        </span>
      </header>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <h3>Your cart is empty</h3>
          <p>Discover premium riding gear curated for you.</p>
          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img
                  src={item.image || "/placeholder.png"}
                  alt={item.name}
                />

                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <span className="price">₹{item.price}</span>

                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                </div>

                <div className="cart-actions">
                  <span className="line-total">
                    ₹{item.price * item.quantity}
                  </span>

                  <button
                    className="remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                  <button
                    className="move"
                    onClick={() => {
                      if (!isWishlisted(item.id)) {
                        addToWishlist(item);
                      }
                      removeFromCart(item.id);
                    }}
                  >
                    Move to Wishlist
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Tax (18%)</span>
              <span>₹{tax}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
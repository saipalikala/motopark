import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/");
    return null;
  }

  return (
    <div className="success-page">
      <h1>Order Confirmed 🎉</h1>

      <div className="order-details">
        <p><strong>Order ID:</strong> {state.id}</p>
        <p><strong>Total Paid:</strong> ₹{state.total}</p>
        <p>
          <strong>Date:</strong>{" "}
          {new Date(state.createdAt).toLocaleString()}
        </p>
        <p><strong>Status:</strong> {state.status}</p>
        <p><strong>Payment:</strong> {state.paymentStatus}</p>
      </div>

      <h3>Items Ordered</h3>

      {state.items.map((item) => (
        <div key={item.id} className="success-item">
          <img src={item.image} alt={item.name} />
          <div>
            <p>{item.name}</p>
            <span>Qty: {item.quantity}</span>
          </div>
          <strong>₹{item.price * item.quantity}</strong>
        </div>
      ))}

      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
};

export default OrderSuccess;
import { useEffect, useState } from "react";
import OrderTimeline from "@/components/OrderTimeline";

import "./MyOrders.css";

const MyOrders = () => {

  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("userToken");

  useEffect(() => {

    const loadOrders = async () => {

      try {

        const res = await fetch(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await res.json();

        setOrders(data);

      } catch (err) {

        console.error("Order fetch error:", err);

      }

    };

    if (token) loadOrders();

  }, [token]);

  return (

    <div className="orders-page">

      <h2>My Orders</h2>

      {orders.length === 0 && (
        <p className="no-orders">
          You haven't placed any orders yet.
        </p>
      )}

      {orders.map(order => (

        <div key={order._id} className="order-card">

          {/* HEADER */}

          <div className="order-header">

            <div>
              <strong>Order ID:</strong> {order._id}
            </div>

            <div className={`status ${order.orderStatus}`}>
              {order.orderStatus}
            </div>

          </div>

          {/* PRODUCTS */}

          <div className="order-items">

            {order.items.map(item => (

              <div
                key={item.productId}
                className="order-item"
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="item-info">

                  <p>{item.name}</p>

                  <span>
                    Qty: {item.quantity}
                  </span>

                </div>

              </div>

            ))}

          </div>

          {/* TIMELINE */}

          <OrderTimeline status={order.orderStatus} />

          {/* TOTAL */}

          <div className="order-total">

            Total: ₹{order.totalAmount}

          </div>

        </div>

      ))}

    </div>

  );

};

export default MyOrders;
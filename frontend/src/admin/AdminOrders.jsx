import { useEffect, useState } from "react";
import { fetchOrdersAPI, updateOrderStatusAPI } from "@/api/orders";
import { useAuth } from "@/context/AuthContext";

const AdminOrders = () => {

  const { token } = useAuth();

  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {

    try {

      const data = await fetchOrdersAPI(token);

      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        console.error("Orders API error:", data);
        setOrders([]);
      }

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {

    if (token) {
      loadOrders();
    }

  }, [token]);

  const handleStatusChange = async (id, status) => {

    await updateOrderStatusAPI(id, status, token);

    setOrders(prev =>
      prev.map(o =>
        o._id === id ? { ...o, orderStatus: status } : o
      )
    );
  };

  return (

    <div>

      <h2>Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(o => (

        <div key={o._id} className="admin-row">

          <p><strong>Customer:</strong> {o.customerName}</p>
          <p><strong>Email:</strong> {o.email}</p>
          <p><strong>Total:</strong> ₹{o.totalAmount}</p>

          <p>
            <strong>Date:</strong>{" "}
            {new Date(o.createdAt).toLocaleString()}
          </p>

          <select
            value={o.orderStatus}
            onChange={(e) =>
              handleStatusChange(o._id, e.target.value)
            }
          >

            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>

          </select>

        </div>

      ))}

    </div>
  );
};

export default AdminOrders;
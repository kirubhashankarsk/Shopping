import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyOrders.css";

const API = "http://localhost:5000/api/orders";
const STATUS_OPTIONS = [
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function MyOrders({ user, setPage, onTrackOrder }) {
  const [orders, setOrders] = useState([]);

  // Optional: set your admin email to restrict status changes
  // const isAdmin = user?.email === "admin@shoppingzone.com";
  const isAdmin = true;

  const fetchOrders = () => {
    if (!user) return;
    axios
      .get(`${API}/${user.email}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Order fetch error:", err));
  };

  useEffect(() => {
    fetchOrders();
  }, [user]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`${API}/${id}/status`, { status: newStatus });
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status: newStatus } : order
        )
      );
    } catch {
      alert("Failed to update order status!");
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchOrders();
    } catch {
      alert("Failed to cancel order!");
    }
  };

  if (!user) {
    return (
      <div className="orders-container" style={{ textAlign: "center" }}>
        <h2>Please login to view your orders</h2>
        <button onClick={() => setPage("login")}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2>MY ORDERS</h2>

      {orders.length === 0 ? (
        <p className="empty-orders">You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-header">
              <span>Order ID: {order._id}</span>

              {isAdmin ? (
                <select
                  value={order.status || "Confirmed"}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="status-select"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="order-status">{order.status || "Confirmed"}</span>
              )}
            </div>

            <div className="order-items">
              {order.items.map((item, idx) => (
                <div className="order-item" key={idx}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>
                      Qty: {item.quantity} × ₹{item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <span>
                Date: {new Date(order.createdAt || Date.now()).toLocaleDateString()}
              </span>
              <strong>Total: ₹{order.totalAmount}</strong>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => onTrackOrder(order._id)}
                  style={{
                    background: "#111",
                    color: "#fff",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "5px",
                  }}
                >
                  Track Order
                </button>
                <button
                  onClick={() => handleCancel(order._id)}
                  style={{
                    background: "#d32f2f",
                    color: "#fff",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "5px",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;

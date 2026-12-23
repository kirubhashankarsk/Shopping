import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OrderTracking.css";

const API = "http://localhost:5000/api/orders/track";
const STEPS = ["Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

function OrderTracking({ selectedOrderId = "" }) {
  const [orderId, setOrderId] = useState(selectedOrderId);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const fetchOrderStatus = async (idToTrack) => {
    if (!idToTrack.trim()) return;
    setError("");
    try {
      const res = await axios.get(`${API}/${idToTrack.trim()}`);
      setOrder(res.data);
    } catch {
      setOrder(null);
      setError("Order not found. Please check your Order ID.");
    }
  };

  useEffect(() => {
    if (selectedOrderId) {
      setOrderId(selectedOrderId);
      fetchOrderStatus(selectedOrderId);
    }
  }, [selectedOrderId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchOrderStatus(orderId);
  };

  const currentStep = order ? STEPS.indexOf(order.status) : -1;

  return (
    <div className="tracking-container">
      <h2>TRACK YOUR ORDER</h2>

      <form className="tracking-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter full Order ID..."
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
        />
        <button type="submit">Track</button>
      </form>

      {error && <p className="tracking-error">{error}</p>}

      {order && (
        <div className="tracking-card">
          <div className="tracking-meta">
            <span>
              <strong>Order ID:</strong> #{order._id.slice(-6).toUpperCase()}
            </span>
            <span>
              <strong>Customer:</strong> {order.userName}
            </span>
            <span>
              <strong>Total:</strong> ₹{order.totalAmount}
            </span>
          </div>

          {order.status === "Cancelled" ? (
            <p className="tracking-cancelled">This order has been Cancelled.</p>
          ) : (
            <div className="tracking-steps">
              {STEPS.map((step, index) => (
                <div
                  key={step}
                  className={`step ${index <= currentStep ? "active" : ""}`}
                >
                  <div className="step-circle">{index + 1}</div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default OrderTracking;

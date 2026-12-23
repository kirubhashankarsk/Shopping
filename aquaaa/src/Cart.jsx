import React from "react";
import axios from "axios";

const API = "http://localhost:5000/api/orders";

const styles = {
  item: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "15px",
    borderBottom: "1px solid #ddd",
    flexWrap: "wrap",
  },
  img: {
    width: "90px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "6px",
  },
  qty: {
    margin: "0 15px",
  },
  checkoutBtn: {
    background: "#111",
    color: "#fff",
    padding: "12px 24px",
    border: "none",
    borderRadius: "6px",
    marginTop: "15px",
  },
};

function Cart({ cart, updateQuantity, removeFromCart, clearCart, user, setPage }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login first to place an order!");
      setPage("login");
      return;
    }

    try {
      await axios.post(API, {
        userEmail: user.email,
        userName: user.name,
        items: cart,
        totalAmount: total,
      });
      alert("Order placed successfully!");
      clearCart();
      setPage("orders");
    } catch {
      alert("Failed to place order!");
    }
  };

  return (
    <div className="home-section">
      <h2>MY SHOPPING CART</h2>

      {cart.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>Your Cart is Empty!</h3>
      ) : (
        <>
          {cart.map(({ _id, name, price, image, quantity }) => (
            <div key={_id} style={styles.item}>
              <img src={image} alt={name} style={styles.img} />

              <div style={{ flex: 1 }}>
                <h3>{name}</h3>
                <p>₹{price}</p>
                <button onClick={() => updateQuantity(_id, -1)}>-</button>
                <span style={styles.qty}>{quantity}</span>
                <button onClick={() => updateQuantity(_id, 1)}>+</button>
              </div>

              <button onClick={() => removeFromCart(_id)}>Remove</button>
            </div>
          ))}

          <h2 style={{ textAlign: "left", marginTop: "20px" }}>
            Total: ₹{total.toFixed(2)}
          </h2>
          <button style={styles.checkoutBtn} onClick={handleCheckout}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;

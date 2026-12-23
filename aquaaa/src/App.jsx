import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Home from "./Home";
import Shop from "./Shop";
import Cart from "./Cart";
import AddProduct from "./AddProduct";
import Login from "./Login";
import MyOrders from "./MyOrders";
import OrderTracking from "./OrderTracking";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [trackId, setTrackId] = useState("");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Backend error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setPage("login");
  };

  const handleTrackOrder = (id) => {
    setTrackId(id);
    setPage("track");
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      return exists
        ? prev.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }];
    });
    alert("Added to cart!");
  };

  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCart([]);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category)
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <Header
        setPage={setPage}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        user={user}
        onLogout={handleLogout}
      />

      {page === "home" && (
        <Home
          products={filteredProducts}
          addToCart={addToCart}
          setCategory={setCategory}
          setPage={setPage}
        />
      )}

      {page === "shop" && (
        <Shop
          products={filteredProducts}
          addToCart={addToCart}
          category={category}
          setCategory={setCategory}
        />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          user={user}
          setPage={setPage}
        />
      )}

      {page === "add" && <AddProduct onProductAdded={fetchProducts} />}

      {page === "login" && <Login onLogin={handleLogin} />}

      {page === "orders" && (
        <MyOrders
          user={user}
          setPage={setPage}
          onTrackOrder={handleTrackOrder}
        />
      )}
      {page === "shop" && (
  <Shop
    products={filteredProducts}
    addToCart={addToCart}
    category={category}
    setCategory={setCategory}
    user={user}
    onProductDeleted={fetchProducts}
  />
)}


      {page === "track" && <OrderTracking selectedOrderId={trackId} />}

      <footer className="footer">
        <h3>SHOPPING ZONE</h3>
        <p>Your Style, Your Shopping Destination.</p>
        <p>© 2026 Shopping Zone. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;

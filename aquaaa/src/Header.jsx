import React from "react";
import { ShoppingCart, Search, Store } from "lucide-react";
import "./Header.css";

function Header({ setPage, cartCount, search, setSearch, user, onLogout }) {
  return (
    <>
      <div className="topbar">
        Free Shipping | Welcome to Shopping Zone {user ? `(${user.name})` : ""}
      </div>

      <header className="header">
        <h2 onClick={() => setPage("home")}>
          <Store size={24} /> SHOPPING ZONE
        </h2>

        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("shop")}>Shop</button>
          <button onClick={() => setPage("add")}>Add Product</button>
          <button onClick={() => setPage("track")}>Track Order</button>
          {user && <button onClick={() => setPage("orders")}>My Orders</button>}
          {user ? (
            <button onClick={onLogout}>Logout</button>
          ) : (
            <button onClick={() => setPage("login")}>Login</button>
          )}
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search size={18} />
          </div>

          <button className="cart-icon" onClick={() => setPage("cart")}>
            <ShoppingCart />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;

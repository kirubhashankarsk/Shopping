import React from "react";
import axios from "axios";
import Category from "./Category";

const API = "http://localhost:5000/api/products";
const ADMIN_EMAIL = "admin@shoppingzone.com"; // Change this to your admin email

function Shop({
  products,
  addToCart,
  category,
  setCategory,
  user,
  onProductDeleted,
}) {
  const isAdmin = user?.email === ADMIN_EMAIL;

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from the store?`)) return;
    try {
      await axios.delete(`${API}/${id}`);
      onProductDeleted?.();
    } catch {
      alert("Failed to delete product!");
    }
  };

  return (
    <div className="home-section">
      <h2>OUR SHOP</h2>

      <Category setCategory={setCategory} />

      <h3 style={{ margin: "20px 0" }}>
        {category === "All" ? "All Products" : category}
      </h3>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co";
                }}
              />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">
                  ₹{product.price}
                  {product.oldPrice > 0 && <del> ₹{product.oldPrice}</del>}
                </p>

                <button onClick={() => addToCart(product)}>Add to Cart</button>

                {isAdmin && (
                  <button
                    onClick={() => handleDelete(product._id, product.name)}
                    style={{
                      background: "#d32f2f",
                      marginTop: "8px",
                    }}
                  >
                    Delete Product
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Shop;

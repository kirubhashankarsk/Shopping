import React from "react";
import Category from "./Category";
import "./Home.css";

function Home({ products, addToCart, setCategory, setPage }) {
  const handleCategorySelect = (value) => {
    setCategory(value);
    setPage("shop");
  };

  return (
    <main>
      <section className="hero">
        <div>
          <h1>DISCOVER YOUR STYLE</h1>
          <p>New Collections | Best Prices | Best Products</p>
          <button onClick={() => setPage("shop")}>SHOP NOW</button>
        </div>
      </section>

      <section className="home-section">
        <h2>SHOP BY CATEGORY</h2>
        <Category setCategory={handleCategorySelect} />
      </section>

      <section className="home-section">
        <div className="section-heading">
          <h2>FEATURED PRODUCTS</h2>
          <button onClick={() => setPage("shop")}>View All</button>
        </div>

        <div className="product-grid">
          {products.slice(0, 8).map((product) => (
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
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;

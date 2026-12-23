import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

const API = "http://localhost:5000/api/products";

const CATEGORIES = [
  "Men",
  "Women",
  "Shoes",
  "Watches",
  "Bags",
  "Electronics",
  "Accessories",
];

const initialState = {
  name: "",
  price: "",
  oldPrice: "",
  category: "",
  image: "",
  description: "",
};

function AddProduct({ onProductAdded }) {
  const [product, setProduct] = useState(initialState);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProduct({ ...product, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API, {
        ...product,
        price: Number(product.price),
        oldPrice: Number(product.oldPrice),
      });
      alert("Product added successfully!");
      setProduct(initialState);
      e.target.reset();
      onProductAdded?.();
    } catch (err) {
      console.error(err);
      alert("Product upload failed!");
    }
  };

  return (
    <div className="add-product">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Selling Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          name="oldPrice"
          type="number"
          placeholder="Original Price"
          value={product.oldPrice}
          onChange={handleChange}
        />

        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          required
        />

        {product.image && (
          <img
            src={product.image}
            alt="Preview"
            style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "6px" }}
          />
        )}

        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;

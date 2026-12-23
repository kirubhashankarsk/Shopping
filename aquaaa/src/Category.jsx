import React from "react";

const CATEGORIES = [
  "All",
  "Men",
  "Women",
  "Shoes",
  "Watches",
  "Bags",
  "Electronics",
  "Accessories",
];

function Category({ setCategory }) {
  return (
    <div className="categories">
      {CATEGORIES.map((category) => (
        <button key={category} onClick={() => setCategory(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}

export default Category;

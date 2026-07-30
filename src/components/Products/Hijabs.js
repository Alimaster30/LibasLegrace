import "./style.css";
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./AppContext";
import ProductDetails from "./ProductDetails";

const Hijabs = () => {
  const { hijabsdata, addToCart } = useContext(AppContext);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOrder, setSortOrder] = useState("default");

  const sortedData = [...hijabsdata].sort((a, b) => {
    if (sortOrder === "low-high") return a.price - b.price;
    if (sortOrder === "high-low") return b.price - a.price;
    if (sortOrder === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div>
      <div className="category-header">
        <h2>Hijabs</h2>
        <div className="category-nav">
          <Link to="/abayapage">Abayas</Link>
          <Link to="/hijabs" className="active">Hijabs</Link>
          <Link to="/accessories">Accessories</Link>
        </div>
      </div>

      <div className="women-shoes-section">
        <div className="shop-toolbar">
          <span className="result-count">{sortedData.length} Products</span>
          <select
            className="sort-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Sort +</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>

        <div className="shoes-container">
          {sortedData.map((product) => (
            <div
              className="shoe-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="card-image-wrapper">
                <img src={product.image} alt={product.name} />
                <span className="quick-view-hint">Quick View</span>
              </div>
              <div className="card-body">
                <h3>{product.name}</h3>
                <p className="card-price">Rs {product.price.toLocaleString()}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          addToCart={addToCart}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default Hijabs;

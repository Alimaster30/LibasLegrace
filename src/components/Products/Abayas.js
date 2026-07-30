import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./AppContext";
import ProductDetails from "./ProductDetails";
import "./style.css";

const Abayas = () => {
  const { addToCart } = useContext(AppContext);

  const abayasdata = [
    { id: "ab1", name: "MW Amblish", price: 1050, image: "images/s1.jpg" },
    { id: "ab2", name: "MW Clestial", price: 1500, image: "images/s2.jpg" },
    { id: "ab3", name: "Graceful Elegance", price: 2000, image: "images/s3.jpg" },
    { id: "ab4", name: "M Charming Floral Sundress", price: 2050, image: "images/s4.jpg" },
    { id: "ab5", name: "Dreamy Chiffon", price: 2330, image: "images/s5.jpg" },
    { id: "ab6", name: "Dreamy Chiffon Wrap Dress", price: 2535, image: "images/s13.jpg" },
    { id: "ab7", name: "Sophisticated Satin Abaya", price: 4440, image: "images/s7.jpg" },
    { id: "ab8", name: "Bohemian Ruffled Maxi Dress", price: 5645, image: "images/s8.jpg" },
    { id: "ab9", name: "Clestial", price: 2350, image: "images/s9.jpg" },
    { id: "ab10", name: "Amblish 10", price: 2455, image: "images/s10.jpg" },
    { id: "ab11", name: "Dreamy Chiffon Wrap Dress", price: 6560, image: "images/s11.jpg" },
    { id: "ab12", name: "Graceful Elegance", price: 2365, image: "images/s12.jpg" },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOrder, setSortOrder] = useState("default");

  const sortedData = [...abayasdata].sort((a, b) => {
    if (sortOrder === "low-high") return a.price - b.price;
    if (sortOrder === "high-low") return b.price - a.price;
    if (sortOrder === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div>
      <div className="category-header">
        <h2>Abayas</h2>
        <div className="category-nav">
          <Link to="/abayapage" className="active">Abayas</Link>
          <Link to="/hijabs">Hijabs</Link>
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

export default Abayas;

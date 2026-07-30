import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./AppContext";
import ProductDetails from "./ProductDetails";
import "./style.css";

const Acessories = () => {
  const { addToCart } = useContext(AppContext);

  const Acessoriesdata = [
    { id: "ac1", name: "HIJAB MAGNET", price: 700, image: "images/a1.jpg" },
    { id: "ac2", name: "HIJAB MAGNET", price: 500, image: "images/a2.jpg" },
    { id: "ac3", name: "HIJAB MAGNET", price: 600, image: "images/a3.jpg" },
    { id: "ac7", name: "SULEMANI AQEEQ", price: 400, image: "images/a11.jpg" },
    { id: "ac8", name: "SULEMANI AQEEQ", price: 560, image: "images/a12.jpg" },
    { id: "ac9", name: "SULEMANI AQEEQ", price: 550, image: "images/a7.jpg" },
    { id: "ac11", name: "FLORA SILK SCRUNCHIE", price: 560, image: "images/a8.jpg" },
    { id: "ac12", name: "FLORA SILK SCRUNCHIE", price: 650, image: "images/a9.jpg" },
    { id: "ac6", name: "FLORA SILK SCRUNCHIE", price: 535, image: "images/a10.jpg" },
    { id: "ac4", name: "AMETHYST HIJAB PIN", price: 780, image: "images/a4.jpg" },
    { id: "ac5", name: "AMETHYST HIJAB PIN", price: 630, image: "images/a5.jpg" },
    { id: "ac10", name: "AMETHYST HIJAB PIN", price: 455, image: "images/a6.jpg" },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOrder, setSortOrder] = useState("default");

  const sortedData = [...Acessoriesdata].sort((a, b) => {
    if (sortOrder === "low-high") return a.price - b.price;
    if (sortOrder === "high-low") return b.price - a.price;
    if (sortOrder === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div>
      <div className="category-header">
        <h2>Accessories</h2>
        <div className="category-nav">
          <Link to="/abayapage">Abayas</Link>
          <Link to="/hijabs">Hijabs</Link>
          <Link to="/accessories" className="active">Accessories</Link>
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

export default Acessories;

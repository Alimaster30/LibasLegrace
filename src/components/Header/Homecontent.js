import React from "react";
import Testimonial from "./Testimonial";
import { Link } from "react-router-dom";

const Homecontent = () => {
  const categories = [
    { name: "Impressions", image: "images/impressions.jpg", link: "/abayapage" },
    { name: "Abayas", image: "images/abayas.jpg", link: "/abayapage" },
    { name: "Kimonos", image: "images/kimonos1.jpg", link: "/abayapage" },
    { name: "Hijabs", image: "images/h13.jpg", link: "/hijabs" },
  ];

  const Newarrivals = [
    { name: "Opulent Charm", price: "Rs 6,990", image: "images/charm.jpg" },
    { name: "Vintage Glam", price: "Rs 12,450", image: "images/vintageglam.jpg" },
    { name: "Luxe", price: "Rs 22,750", image: "images/luxe.jpg" },
    { name: "Serene", price: "Rs 14,250", image: "images/serene.jpg" },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="home-hero">
        <img src="images/ss1.jpg" alt="Libaslegrace Collection" />
        <div className="home-hero-overlay">
          <p className="home-hero-sub">New Collection</p>
          <h1 className="home-hero-title">Elegance Redefined</h1>
          <Link to="/abayapage" className="home-hero-btn">Shop Now</Link>
        </div>
      </div>

      {/* Categories */}
      <section className="home-section">
        <h2 className="home-section-title">Shop by Category</h2>
        <div className="home-categories">
          {categories.map((cat, i) => (
            <Link to={cat.link} className="home-cat-card" key={i}>
              <div className="home-cat-img">
                <img src={cat.image} alt={cat.name} />
              </div>
              <span className="home-cat-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="home-section">
        <h2 className="home-section-title">New Arrivals</h2>
        <div className="home-arrivals">
          {Newarrivals.map((product, i) => (
            <div className="home-arrival-card" key={i}>
              <div className="home-arrival-img">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="home-arrival-info">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="home-view-all">
          <Link to="/abayapage" className="home-view-all-link">View All</Link>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonial />

      {/* Bottom Banner */}
      <div className="home-bottom-banner">
        <img src="/malbus1.jpg" alt="Luxe Malbus" />
        <div className="home-banner-overlay">
          <h2>Luxe Malbus</h2>
          <p>Head Office: Multan</p>
          <p>Mon — Thu, 11 AM — 11 PM &nbsp;|&nbsp; Fri — Sun, 11 AM — 12 AM</p>
        </div>
      </div>
    </div>
  );
};

export default Homecontent;

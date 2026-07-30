import React, { useState, useContext } from "react";
import "./Style.css";
import Head from "./Head";
import { Link } from "react-router-dom";
import { AppContext } from "../Products/AppContext";
const Header = () => {
  const { cartCount } = useContext(AppContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const logoStyle = {
    fontWeight: "300",
    fontSize: "22px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: "#111",
    textDecoration: "none",
  };

  const accentStyle = {
    fontWeight: "300",
    color: "#111",
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Head />
      <header>
        <div className="header-container">
          <div className="logo">
            <Link to="/" style={logoStyle}>
              libas<span style={accentStyle}>lé</span>grace
            </Link>
          </div>

          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={menuOpen ? "nav-open" : ""}>
            <ul>
              <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
              <li><Link to="/abayapage" onClick={closeMenu}>ABAYAS</Link></li>
              <li><Link to="/hijabs" onClick={closeMenu}>HIJABS</Link></li>
              <li><Link to="/accessories" onClick={closeMenu}>ACCESSORIES</Link></li>
              <li><Link to="/aboutus" onClick={closeMenu}>ABOUT</Link></li>
              <li><Link to="/contactus" onClick={closeMenu}>CONTACT</Link></li>
              <li className="cart-icon">
                <Link to="/cart" onClick={closeMenu}>
                  <i className="fa fa-shopping-cart"></i>
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </Link>
              </li>
              <li className="user-icon">
                <Link to="/login" onClick={closeMenu}>
                  <i className="fa fa-user"></i> LOGIN
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;

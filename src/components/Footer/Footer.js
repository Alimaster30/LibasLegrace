import React from "react";
import { Link } from "react-router-dom";
import "./Style.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-row">
          <div className="footer-col">
            <h3 className="footer-heading">
              Libas<span>legrace</span>
            </h3>
            <p className="footer-description">
              <strong>libaslégrace</strong> our brand is a reflection of the
              timeless essence of covering oneself in accordance with the
              directives of Allah.
            </p>
            <div className="footer-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="Facebook">
                <i className="fa fa-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="Instagram">
                <i className="fa fa-instagram"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="Twitter">
                <i className="fa fa-twitter"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="YouTube">
                <i className="fa fa-youtube"></i>
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/aboutus">About</Link></li>
              <li><Link to="/contactus">Contact</Link></li>
              <li><Link to="/abayapage">Abayas</Link></li>
              <li><Link to="/hijabs">Hijabs</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="footer-contact">
              <li>
                <i className="fa fa-map-marker"></i>Multan, Pakistan
              </li>
              <li>
                <i className="fa fa-phone"></i>0315-6151821
              </li>
              <li>
                <i className="fa fa-envelope"></i>
                <a href="mailto:thetahiraliofficial@gmail.com">
                  thetahiraliofficial@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-text">
          &copy; 2026 libaslegrace All Rights Reserved. | Designed by
          tahirali with ❤️ from Pakistan <img src="https://flagcdn.com/20x15/pk.png" alt="🇵🇰" style={{ width: '16px', height: '12px', verticalAlign: 'middle', marginLeft: '2px' }} />
        </p>
      </div>
    </footer>
  );
};

export default Footer;


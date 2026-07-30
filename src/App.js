import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import { AppProvider } from "./components/Products/AppContext";
import Home from "./Pages/Home";
import Abayapage from "./Pages/Abayapage";
import Hijabpage from "./Pages/Hijabpage";
import Accessoriespage from "./Pages/Accessoriespage";
import Aboutpage from "./Pages/Aboutpage";
import Contactpage from "./Pages/Contactpage";
import Loginpage from "./Pages/Loginpage";
import Cartpage from "./Pages/Cartpage";
import SignUpPage from "./Pages/SignUPage";
import Checkout from "./Pages/Checkout";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

const NotFound = () => (
  <div className="page-wrapper">
    <Header />
    <div className="page-content" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <h1 style={{ fontSize: "72px", fontWeight: 300, letterSpacing: "8px", color: "#111", margin: "0 0 10px" }}>404</h1>
        <p style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#999", margin: "0 0 30px" }}>Page not found</p>
        <Link to="/" style={{ display: "inline-block", padding: "12px 40px", border: "1px solid #111", background: "#111", color: "#fff", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none" }}>
          Back to Home
        </Link>
      </div>
    </div>
    <Footer />
  </div>
);

const App = () => {
  return (
    <AppProvider>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/abayapage" element={<Abayapage />} />
          <Route path="/hijabs" element={<Hijabpage />} />
          <Route path="/accessories" element={<Accessoriespage />} />
          <Route path="/contactus" element={<Contactpage />} />
          <Route path="/aboutus" element={<Aboutpage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/cart" element={<Cartpage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </AppProvider>
  );
};

export default App;


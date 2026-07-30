import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import CheckoutPage from "../components/Checkout/Checkout";
const Checkout = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <div className="page-content"><CheckoutPage /></div>
      <Footer />
    </div>
  );
};

export default Checkout;

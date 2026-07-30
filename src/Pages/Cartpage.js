import React from "react";
import Cart from "../components/Products/Cart";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const Cartpage = () => {
  return (
<div className="page-wrapper">
  <Header />
  <div className="page-content"><Cart/></div>
  <Footer />
</div>
  );
};

export default Cartpage;


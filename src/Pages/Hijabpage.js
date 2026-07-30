import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Hijabs from "../components/Products/Hijabs";
const Hijabpage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <div className="page-content"><Hijabs /></div>
      <Footer />
    </div>
  );
};

export default Hijabpage;

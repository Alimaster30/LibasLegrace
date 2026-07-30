import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ContactUs from "../components/Contactus/ContactUs";
const Contactpage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <div className="page-content"><ContactUs/></div>
      <Footer />
    </div>
  );
};

export default Contactpage;

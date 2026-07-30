import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Login from "../components/login/Login";

const Loginpage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <div className="page-content"><Login /></div>
      <Footer />
    </div>
  );
};

export default Loginpage;

import React from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import AboutUsPage from '../components/Aboutus/Aboutus'
const Aboutpage = () => {
  return (
    <div className="page-wrapper">
        <Header/>
      <div className="page-content"><AboutUsPage/></div>
      <Footer/>
    </div>
  )
}

export default Aboutpage
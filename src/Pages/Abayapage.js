import React from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Abaya from '../components/Products/Abayas'

const Abayapage = () => {
  return (
    <div className="page-wrapper">
        <Header/>
        <div className="page-content"><Abaya/></div>
        <Footer/>
    </div>
  )
}

export default Abayapage
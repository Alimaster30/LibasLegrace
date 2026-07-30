import React from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Acessories from '../components/Products/Acessories'
const Accessoriespage = () => {
  return (
    <div className="page-wrapper">
        <Header/>
      <div className="page-content"><Acessories/></div>
      <Footer/>
    </div>
  )
}

export default Accessoriespage
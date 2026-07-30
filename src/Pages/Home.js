import React from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Homecontent from '../components/Header/Homecontent'

const Home = () => {
  return (
    <div className="page-wrapper">
        <Header/>
        <div className="page-content"><Homecontent/></div>
        <Footer/>
    </div>
  )
}

export default Home
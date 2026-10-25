import React from 'react'
import Awards from './Awards'
import Hero from './Hero'
import Education from './Education'
import Pricing from './Pricing'
import Stats from './Stats'
import OpenAccount from "../OpenAccount"
import Navbar from "../Navbar"
import Footer from "../Footer"

function HomePage() {
  return (
    <>
        <Navbar/>
        <Hero/>
        <Awards/>
        <Education/>
        <Pricing/>
        <Stats/>
        <OpenAccount />
        <Footer/>

    </>
)
}

export default HomePage
import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Collection from './components/Collection'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {

  return (
    <div className='bg-gray-100'>
      <Navbar/>
      <Hero/>
      <Collection/>
      <AboutUs/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default App

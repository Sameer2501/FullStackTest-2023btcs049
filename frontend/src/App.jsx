import React from 'react'
import ContactForm from './components/ContactForm'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Client from './components/Client'
import Pricing from './components/Pricing'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Services/>
      <About/>
      <Testimonials/>
      <Pricing/>
      <Client/>
      <ContactForm/>
      <Footer/>
    </div>
  )
}

export default App
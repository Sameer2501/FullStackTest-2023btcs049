import React from 'react'
import wix from '../assets/wix.avif'

const Hero = () => {
  return (
    <div id="home" className="relative mt-20 scroll-mt-20">
     
      <img
        src={wix}
        alt="Hero Background"
        className="w-full h-[80vh] md:h-[90vh] object-cover"
      />

     
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-20">
        <h1 className="text-black text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold drop-shadow-lg leading-tight animate-pulse">
          The Power <br /> of Good Advice
        </h1>

        <p className="text-black mt-6 text-base sm:text-lg md:text-xl max-w-2xl">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam
          veritatis temporibus placeat, sequi aliquid ipsam.
        </p>

        <button className="mt-8 px-6 py-3 bg-black text-white rounded-3xl text-sm sm:text-base font-medium w-fit hover:bg-violet-600 transition">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default Hero

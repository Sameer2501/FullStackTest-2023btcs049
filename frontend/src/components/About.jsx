import React from 'react'
import wix2 from '../assets/wix2.avif'  

const About = () => {
  return (
    <div 
      id="about" 
      className="flex flex-col md:flex-row scroll-mt-20 bg-gray-200 gap-10 md:gap-20 items-center"
    >
      
      <div className="py-6 px-6 md:px-8 max-w-[800px] text-center md:text-left">
        <p className="text-violet-500 font-bold">ABOUT</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl mt-6 md:mt-10">
          Our Experts Are the Finest
        </h1>
        <p className="mt-6 md:mt-10 text-sm sm:text-base leading-relaxed text-gray-700">
          I'm a paragraph. Click here to add your own text and edit me. It’s easy. 
          Just click “Edit Text” or double click me to add your own content and 
          make changes to the font. Feel free to drag and drop me anywhere you like 
          on your page. I’m a great place for you to tell a story and let your users 
          know a little more about you.
          <br /><br />
          This is a great space to write a long text about your company and your 
          services. You can use this space to go into a little more detail about 
          your company. Talk about your team and what services you provide. Tell 
          your visitors the story of how you came up with the idea for your business 
          and what makes you different from your competitors. Make your company stand 
          out and show your visitors who you are.
        </p>
      </div>

     
      <div className="w-full md:w-1/2">
        <img 
          src={wix2} 
          alt="About Us" 
          className="w-full h-[40vh] sm:h-[60vh] md:h-[80vh] object-cover"
        />
      </div>
    </div>
  )
}

export default About

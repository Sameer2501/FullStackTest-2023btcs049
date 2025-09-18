import React from 'react'

const Testimonials = () => {
  return (
    <section  id="testimonials" className="bg-violet-500 scroll-mt-20  text-white py-16 text-center ">
      <h3 className="uppercase tracking-widest text-sm font-semibold mb-6">
        Testimonials
      </h3>

      <p className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-snug animate-pulse">
        “I'm a testimonial. Click to edit me and add text”
      </p>

      <div className="mt-10">
        <h4 className="font-bold text-lg">Josh Phillips</h4>
        <p className="text-sm opacity-80">Company name</p>
      </div>
    </section>
  )
}

export default Testimonials

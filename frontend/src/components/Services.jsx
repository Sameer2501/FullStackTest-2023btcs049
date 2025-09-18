import React from "react";
import { FaRegLightbulb } from "react-icons/fa";   
import { FaRegChartBar } from "react-icons/fa";   
import { FaRegMoneyBillAlt } from "react-icons/fa"; 

const Services = () => {
  const services = [
    {
      title: "Business Plans",
      description: "I'm a paragraph. Click here to add your own text and edit me.",
      icon: <FaRegLightbulb className="text-violet-500 text-6xl sm:text-7xl md:text-8xl animate-bounce" />,
    },
    {
      title: "Accounting Services",
      description: "I'm a paragraph. Click here to add your own text and edit me.",
      icon: <FaRegChartBar className="text-violet-500 text-6xl sm:text-7xl md:text-8xl animate-bounce" />,
    },
    {
      title: "Finance Optimization",
      description: "I'm a paragraph. Click here to add your own text and edit me.",
      icon: <FaRegMoneyBillAlt className="text-violet-500 text-6xl sm:text-7xl md:text-8xl animate-bounce" />,
    },
  ];

  return (
    <section id="services" className="py-12 scroll-mt-20 bg-white text-center">
      {/* Heading */}
      <h2 className="text-lg sm:text-xl font-bold mt-8 text-violet-500">Our Services</h2>
      <p className="text-2xl sm:text-3xl md:text-4xl mt-4 font-bold mb-[60px]">
        Taking Your Business to the Next Level.
      </p>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mt-[60px] mb-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-4 hover:scale-105 transition-transform"
          >
            {service.icon}
            <h3 className="text-base sm:text-lg font-semibold text-indigo-950">
              {service.title}
            </h3>
            <p className="text-gray-600 max-w-xs text-sm sm:text-base">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* Numbers Section */}
      <div className="w-full px-6 sm:px-10 bg-slate-800 py-[30px] mt-[80px]">
        <p className="text-white text-center pt-8 text-2xl sm:text-3xl md:text-4xl font-bold">
          We’re Good with Numbers
        </p>    

        {/* Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-y-12 mt-8 text-center">
          <p className="text-white text-4xl sm:text-5xl font-extrabold">15</p>
          <p className="text-white text-4xl sm:text-5xl font-extrabold">36</p>
          <p className="text-white text-4xl sm:text-5xl font-extrabold">120</p>
          <p className="text-white text-4xl sm:text-5xl font-extrabold">9</p>
        </div>

        {/* Labels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 sm:gap-y-8 mt-4 text-center">
          <p className="text-white text-sm sm:text-base md:text-xl font-bold">Years of Experience</p>
          <p className="text-white text-sm sm:text-base md:text-xl font-bold">Team Members</p>
          <p className="text-white text-sm sm:text-base md:text-xl font-bold">Happy Clients</p>
          <p className="text-white text-sm sm:text-base md:text-xl font-bold">Countries Served</p>
        </div>
      </div>
    </section>
  );
};

export default Services;

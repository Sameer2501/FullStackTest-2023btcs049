import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 w-screen">
      <div className="flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="font-bold text-xl">BizBud</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 cursor-pointer">
          <li><a href="#home" className="hover:text-violet-500">Home</a></li>
          <li><a href="#services" className="hover:text-violet-500">Services</a></li>
          <li><a href="#about" className="hover:text-violet-500">About</a></li>
          <li><a href="#testimonials" className="hover:text-violet-500">Testimonials</a></li>
          <li><a href="#clients" className="hover:text-violet-500">Clients</a></li>
        </ul>

        
        <div className="hidden md:block">
          <a href="#contact">
            <button className="px-4 py-2 bg-black text-white rounded-3xl hover:bg-violet-600">
              Contact
            </button>
          </a>
        </div>

       
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

    
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 pb-4">
          <ul className="flex flex-col gap-4 cursor-pointer">
            <li><a href="#home" className="hover:text-violet-500" onClick={() => setIsOpen(false)}>Home</a></li>
            <li><a href="#services" className="hover:text-violet-500" onClick={() => setIsOpen(false)}>Services</a></li>
            <li><a href="#about" className="hover:text-violet-500" onClick={() => setIsOpen(false)}>About</a></li>
            <li><a href="#testimonials" className="hover:text-violet-500" onClick={() => setIsOpen(false)}>Testimonials</a></li>
            <li><a href="#clients" className="hover:text-violet-500" onClick={() => setIsOpen(false)}>Clients</a></li>
            <li>
              <a href="#contact" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 bg-black text-white rounded-3xl hover:bg-violet-600">
                  Contact
                </button>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

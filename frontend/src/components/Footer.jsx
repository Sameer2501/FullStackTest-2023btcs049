import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">MyCompany</h2>
          <p className="text-sm leading-relaxed">
            We help businesses grow with modern solutions and world-class services. 
            Taking your business to the next level.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-violet-400">Home</a></li>
            <li><a href="#about" className="hover:text-violet-400">About</a></li>
            <li><a href="#services" className="hover:text-violet-400">Services</a></li>
            <li><a href="#contact" className="hover:text-violet-400">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Services</h2>
          <ul className="space-y-2">
            <li><a href="#web" className="hover:text-violet-400">Web Development</a></li>
            <li><a href="#design" className="hover:text-violet-400">UI/UX Design</a></li>
            <li><a href="#seo" className="hover:text-violet-400">SEO Optimization</a></li>
            <li><a href="#marketing" className="hover:text-violet-400">Digital Marketing</a></li>
          </ul>
        </div>

        
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Contact Us</h2>
          <p className="text-sm">Email: sameer@company.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-violet-400">🌐</a>
            <a href="#" className="hover:text-violet-400">🐦</a>
            <a href="#" className="hover:text-violet-400">📘</a>
            <a href="#" className="hover:text-violet-400">📸</a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-gray-700 text-center pt-6 text-sm">
        © {new Date().getFullYear()} MyCompany. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

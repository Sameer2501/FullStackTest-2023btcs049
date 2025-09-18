
import React, { useState,useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  FaLinkedin,
  FaFacebookSquare,
  FaTwitterSquare,
} from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.status === 200) {
        toast.success("Message sent successfully");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };
  useEffect(() => {
  AOS.init({ duration: 1000 });
}, []);

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
   
      <div  className="flex flex-col justify-center space-y-6">
        <p className="text-violet-500 font-semibold uppercase tracking-wide">Contact</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Let’s Work Together
        </h2>

        <div className="space-y-2 text-gray-700">
          <p>500 Terry Francine St. San Francisco, CA 94158</p>
          <p>info@mysite.com</p>
          <p>Tel: 123-456-7890</p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 text-2xl text-gray-700">
          <a href="#" className="hover:text-violet-600">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-violet-600">
            <FaFacebookSquare />
          </a>
          <a href="#" className="hover:text-violet-600">
            <FaTwitterSquare />
          </a>
        </div>
      </div>

     
      <div className="p-6 bg-white shadow-lg rounded-2xl" data-aos="fade-left">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Contact Us
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none resize-none"
          />

          <button
            type="submit"
            className="w-full bg-violet-600 text-white py-2 rounded-lg hover:bg-violet-700 transition duration-300 font-medium"
          >
            Send
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </section>
  );
};

export default ContactForm;

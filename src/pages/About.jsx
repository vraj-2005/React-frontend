import React from "react";
import { useNavigate } from "react-router-dom";


const About = () => {
  const navigate = useNavigate();
  return (
    <div>
      {/* Header */}
      <div className="bg-blue-600 text-white text-center py-12">
        <h1 className="text-4xl font-bold">About Urban Fusion</h1>
        <p className="mt-2 text-lg">Your favorite fashion store</p>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Story Section */}
        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Urban Fusion was started in 2018 to bring quality clothes to everyone. 
          We believe everyone should look and feel great in what they wear.
        </p>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Today, we serve over 1 million happy customers with our wide range of 
          stylish and affordable clothing. We work hard to provide the best service.
        </p>

        {/* Why Choose Us */}
        <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
        <ul className="text-gray-700 space-y-3 mb-6">
          <li>✓ High-quality clothes at affordable prices</li>
          <li>✓ Wide variety of styles and sizes</li>
          <li>✓ Fast shipping and easy returns</li>
          <li>✓ 24/7 customer support</li>
        </ul>

        {/* Quick Facts */}
        <h2 className="text-3xl font-bold mb-4">Quick Facts</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-100 p-4 rounded text-center">
            <p className="text-2xl font-bold text-blue-600">1M+</p>
            <p className="text-sm text-gray-700">Customers</p>
          </div>
          <div className="bg-green-100 p-4 rounded text-center">
            <p className="text-2xl font-bold text-green-600">500+</p>
            <p className="text-sm text-gray-700">Products</p>
          </div>
          <div className="bg-purple-100 p-4 rounded text-center">
            <p className="text-2xl font-bold text-purple-600">50+</p>
            <p className="text-sm text-gray-700">Countries</p>
          </div>
          <div className="bg-yellow-100 p-4 rounded text-center">
            <p className="text-2xl font-bold text-yellow-600">6+</p>
            <p className="text-sm text-gray-700">Years</p>
          </div>
        </div>

        {/* Team */}
        <h2 className="text-3xl font-bold mb-4">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-100 p-4 rounded text-center">
            <p className="text-4xl mb-2">👨‍💼</p>
            <p className="font-bold">Dobaria Vraj</p>
            <p className="text-sm text-gray-700">Founder & CEO</p>
          </div>
          <div className="bg-gray-100 p-4 rounded text-center">
            <p className="text-4xl mb-2">👩‍🎨</p>
            <p className="font-bold">Nand Kanani</p>
            <p className="text-sm text-gray-700">Design Lead</p>
          </div>
          <div className="bg-gray-100 p-4 rounded text-center">
            <p className="text-4xl mb-2">👨‍💻</p>
            <p className="font-bold">Aditya Kuril</p>
            <p className="text-sm text-gray-700">Manager</p>
          </div>
        </div>

        {/* Contact */}
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-700 mb-2">📧 Email: info@Urban Fusion.com</p>
        <p className="text-gray-700 mb-2">📱 Phone: +91-1234567890</p>
        <p className="text-gray-700 mb-6">📍 Location: Navsari, India</p>

        <button onClick={() => navigate("/contact")} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Contact Us
        </button>
      </div>

      <footer className="bg-gray-800 h-20 text-gray-200 py-8 mt-25">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-center md:text-left">&copy; 2025 Urban Fusion. All rights reserved.</p>

        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Facebook</a>
          <a href="#" className="hover:text-white transition">Instagram</a>
          <a href="#" className="hover:text-white transition">Twitter</a>
          <a href="#" className="hover:text-white transition">LinkedIn</a>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default About;

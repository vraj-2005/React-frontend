import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-800 h-20 text-gray-200 py-8 mt-65">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-center md:text-left">&copy; 2025 Urban Fusion. All rights reserved.</p>

        <div className="flex space-x-4 mt-4 md:mt-0 items-center">
          <Link
            to="/merchant2/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            Merchant Login
          </Link>
          <a href="#" className="hover:text-white transition">Facebook</a>
          <a href="#" className="hover:text-white transition">Instagram</a>
          <a href="#" className="hover:text-white transition">Twitter</a>
          <a href="#" className="hover:text-white transition">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

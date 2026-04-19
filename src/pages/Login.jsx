import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");

        //  save user in localStorage
        localStorage.setItem("user", JSON.stringify(data.user));

        // Fetch and save user's cart
        try {
          const cartRes = await fetch(`${import.meta.env.VITE_API_URL}/api/cart/${data.user.email}`);
          if (cartRes.ok) {
            const cartData = await cartRes.json();
            const initializedCart = cartData.map((item) => ({
              ...item,
              quantity: item.quantity || 1,
            }));
            localStorage.setItem("cart", JSON.stringify(initializedCart));
          }
        } catch (err) {
          console.error("Fetch cart error on login:", err);
        }

        // Fetch and save user's wishlist
        try {
          const wlRes = await fetch(`${import.meta.env.VITE_API_URL}/api/wishlist/${data.user.email}`);
          if (wlRes.ok) {
            const wlData = await wlRes.json();
            localStorage.setItem("wishlist", JSON.stringify(wlData));
          }
        } catch (err) {
          console.error("Fetch wishlist error on login:", err);
        }

        navigate("/"); // redirect home
        window.location.reload(); // reload so Navbar updates
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600">Login</h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {/* User Register Link */}
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

        {/*  Added Admin Link */}
        <p className="text-center text-gray-600 mt-2">
          Are you an Admin?{" "}
          <Link
            to="/admin"
            className="text-red-600 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const navigate = useNavigate();

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(wishlist.length);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    updateCartCount();
    updateWishlistCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("wishlistUpdated", updateWishlistCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("wishlistUpdated", updateWishlistCount);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");
    setUser(null);
    setCartCount(0);
    setWishlistCount(0);
    navigate("/");
    window.location.reload();
  };

  const linkClass = "px-3 py-2 rounded-md transition font-medium";
  const activeClass = "bg-white text-blue-600";
  const inactiveClass = "text-white hover:bg-blue-500";

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">Urban Fushion</h1>

      <div className="space-x-4 flex items-center">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? `${linkClass} ${activeClass}` : `${linkClass} ${inactiveClass}`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? `${linkClass} ${activeClass}` : `${linkClass} ${inactiveClass}`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            isActive ? `${linkClass} ${activeClass}` : `${linkClass} ${inactiveClass}`
          }
        >
          Categories
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? `${linkClass} ${activeClass}` : `${linkClass} ${inactiveClass}`
          }
        >
          About
        </NavLink>

        {/*  Address added here */}
        <NavLink
          to="/address"
          className={({ isActive }) =>
            isActive ? `${linkClass} ${activeClass}` : `${linkClass} ${inactiveClass}`
          }
        >
          Address
        </NavLink>

        <NavLink
          to="/wishlist"
          className={`${linkClass} ${inactiveClass} relative`}
        >
          Wishlist
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {wishlistCount}
            </span>
          )}
        </NavLink>

        <NavLink
          to="/cart"
          className={`${linkClass} ${inactiveClass} relative`}
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </NavLink>

        {user ? (
          <>
            <span className="font-semibold hover:cursor-pointer" onClick={() => navigate("/user-panel")
            }>Welcome, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Sign Out
            </button>
          </>
        ) : (
          <NavLink to="/login">
            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
              Login
            </button>
          </NavLink>
        )}
      </div>
    </nav>
  );
}

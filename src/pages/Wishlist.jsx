import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/wishlist/${user.email}`);
        const data = await res.json();
        setWishlist(data);
        localStorage.setItem("wishlist", JSON.stringify(data));
        window.dispatchEvent(new Event("wishlistUpdated"));
      } catch (err) {
        console.error("Fetch wishlist error", err);
      }
    } else {
      const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      setWishlist(storedWishlist);
    }
  };

  const removeFromWishlist = async (itemName) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      try {
        await fetch(`${import.meta.env.VITE_API_URL}/api/wishlist/remove`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: user.email, itemName }),
        });
        fetchWishlist();
      } catch (err) {
        console.error("Remove from wishlist error", err);
      }
    } else {
      const updated = wishlist.filter((item) => item.name !== itemName);
      setWishlist(updated);
      localStorage.setItem("wishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("wishlistUpdated"));
    }
  };

  const moveToCart = async (item) => {
    // 1. Add to cart locally
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((c) => c.name === item.name);
    if (exists) {
      exists.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage")); // Trigger Navbar update

    // 2. Sync cart to backend if logged in
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      try {
        await fetch(`${import.meta.env.VITE_API_URL}/api/cart/sync`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: user.email, items: cart }),
        });
      } catch (err) {
        console.error("Sync cart error", err);
      }
    }

    // 3. Remove from wishlist
    removeFromWishlist(item.name);
    alert(`${item.name} moved to Cart!`);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6">Your Wishlist</h2>

        {wishlist.length === 0 ? (
          <p className="text-gray-600">Your wishlist is empty.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {wishlist.map((item, index) => (
              <li
                key={index}
                className="bg-white p-4 rounded shadow flex flex-col items-center text-center space-y-4"
              >
                <img
                  src={`${import.meta.env.VITE_API_URL}${item.image}`}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded"
                />
                <h3 className="font-medium text-lg">{item.name}</h3>
                <p className="text-blue-500 font-semibold">₹{item.price}</p>
                <div className="flex w-full space-x-2 mt-4">
                  <button
                    onClick={() => moveToCart(item)}
                    className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
                  >
                    Move to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.name)}
                    className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

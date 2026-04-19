import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Load cart from localStorage or backend on mount
  useEffect(() => {
    const fetchCart = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user) {
        try {
          const res = await fetch(`${import.meta.env.VITE_API_URL}/api/cart/${user.email}`);
          const data = await res.json();
          const initializedCart = data.map((item) => ({
            ...item,
            quantity: item.quantity || 1,
          }));
          setCart(initializedCart);
          localStorage.setItem("cart", JSON.stringify(initializedCart));
          window.dispatchEvent(new Event("storage"));
        } catch (err) {
          console.error("Fetch cart error", err);
        }
      } else {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        const initializedCart = storedCart.map((item) => ({
          ...item,
          quantity: item.quantity || 1,
        }));
        setCart(initializedCart);
      }
    };
    fetchCart();
  }, []);

  // Update localStorage and backend whenever cart changes
  const updateCart = async (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage")); // Trigger Navbar update

    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      try {
        await fetch(`${import.meta.env.VITE_API_URL}/api/cart/sync`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: user.email, items: updatedCart }),
        });
      } catch (err) {
        console.error("Sync cart error", err);
      }
    }
  };

  // Increase quantity
  const increaseQty = (index) => {
    const updatedCart = [...cart];
    // Check if item.stock exists and if we've reached it (default to 10 if not defined)
    const availableStock = updatedCart[index].stock !== undefined ? updatedCart[index].stock : 10;
    
    if (updatedCart[index].quantity < availableStock) {
      updatedCart[index].quantity += 1;
      updateCart(updatedCart);
    } else {
      alert(`Sorry, only ${availableStock} items are available in stock.`);
    }
  };

  // Decrease quantity
  const decreaseQty = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      updateCart(updatedCart);
    }
  };

  // Remove item
  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    updateCart(updatedCart);
  };

  // Clear entire cart
  const clearCart = () => {
    updateCart([]);
  };

  const moveToWishlist = async (item, index) => {
    // 1. Add to wishlist locally
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = wishlist.find((w) => w.name === item.name);
    if (!exists) wishlist.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));

    // 2. Sync wishlist to backend if logged in
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      try {
        await fetch(`${import.meta.env.VITE_API_URL}/api/wishlist/add`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: user.email, item }),
        });
      } catch (err) {
        console.error("Add wishlist error", err);
      }
    }

    // 3. Remove from cart
    removeFromCart(index);
    alert(`${item.name} moved to Wishlist!`);
  };

  //  Buy single product → go to checkout
  const buyItem = (item) => {
    // Save the single product temporarily
    localStorage.setItem("buyNowItem", JSON.stringify(item));
    // Navigate to checkout
    navigate("/checkout");
  };

  //  Buy all items in cart (grand buy)
  const buyAll = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please sign in or register first!");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Clear specific buyNow items to ensure checkout falls back to testing the cart
    localStorage.removeItem("buyNowItem");
    localStorage.removeItem("buyNowItems");

    navigate("/checkout");
  };

  // Calculate Grand Total
  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6">Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <ul className="space-y-4">
              {cart.map((item, index) => (
                <li
                  key={index}
                  className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded shadow"
                >
                  <div className="flex items-center space-x-6">
                    <img
                      src={`${import.meta.env.VITE_API_URL}${item.image}`}
                      alt={item.name}
                      className="w-24 h-32 object-contain rounded bg-white"
                    />
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-blue-500 font-semibold">
                        ₹{item.price} x {item.quantity} = ₹
                        {item.price * item.quantity}
                      </p>
                      <div className="mt-2 flex items-center space-x-2">
                        <button
                          onClick={() => decreaseQty(index)}
                          className="bg-gray-300 px-2 rounded hover:bg-gray-400"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(index)}
                          disabled={item.quantity >= (item.stock !== undefined ? item.stock : 10)}
                          className={`px-2 rounded ${
                            item.quantity >= (item.stock !== undefined ? item.stock : 10)
                              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                              : "bg-gray-300 hover:bg-gray-400"
                          }`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end space-y-2">
                    <button
                      onClick={() => buyItem(item)}
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => moveToWishlist(item, index)}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                    >
                      Move to Wishlist
                    </button>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Grand Total and Buy All / Clear All */}
            <div className="mt-6 flex justify-between items-center">
              <h3 className="text-xl font-bold">Grand Total: ₹{grandTotal}</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={buyAll}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  Buy All
                </button>
                <button
                  onClick={clearCart}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

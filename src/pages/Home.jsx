import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [aproducts, setAproducts] = useState([]);
  const navigate = useNavigate();
  let category = "all";


  // 🧠 Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  //  Fetch products from backend (admin-added)
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
      const data = await res.json();
      setAproducts(data);
      console.log(aproducts);


    } catch (error) {
      console.error(" Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    setProducts(aproducts); // Initialize products with all fetched products

  }, []);

  //  Get current logged-in user
  const getUser = () => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  };

  //  Add to Cart (only if logged in)
  const addToCart = (product) => {
    const user = getUser();
    if (!user) {
      alert("Please sign in or register first!");
      navigate("/login");
      return;
    }

    const existing = cart.find((item) => item._id === product._id);
    let updatedCart;

    if (existing) {
      updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Sync to backend
    fetch(`${import.meta.env.VITE_API_URL}/api/cart/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: user.email, items: updatedCart }),
    }).catch(err => console.error("Sync cart error", err));

    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("storage")); // Trigger Navbar update
    alert(`${product.name} added to cart!`);
  };

  //  Buy Now → only if logged in
  const buyNow = (product) => {
    const user = getUser();
    if (!user) {
      alert("Please sign in or register first!");
      navigate("/login");
      return;
    }

    localStorage.setItem("buyNowItem", JSON.stringify(product));
    navigate("/checkout");
  };

  // 🎁 Static offers (optional)
  const offers = [
    {
      id: 1,
      image:
        "images/4f14bd093f07714a69c6383da11a47780f1c6a22f5a8766cf04069a695ead5cd.jpg",
      title: "Big Sale!",
    },
    {
      id: 2,
      image: "images/b3bdc174-870f-40a7-893b-783858b406f3_1024.jpeg",
      title: "BOGO Offer",
    },
    {
      id: 3,
      image:
        "images/fashion-sale-banner-template-design-389dc7a74f096738d1d425314404a2cd_screen.jpg",
      title: "Latest Fashion",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* 🌟 Hero Section */}
      <div className="bg-blue-500 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Urban Fusion</h1>
        <p className="text-lg">Discover the latest fashion for men.</p>
      </div>

      {/* 🎯 Offers Section */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-semibold mb-6">Special Offers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="relative rounded overflow-hidden shadow-lg hover:shadow-xl transition"
              onClick={() => navigate("/products")}
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-center font-semibold">
                {offer.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🎨 Hero Image Section with Floating Button */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="relative rounded-lg overflow-hidden shadow-2xl">
          <img
            src="hero.png"
            alt="Hero Banner"
            className="w-full h-auto object-fill hover:brightness-40 transition duration-300"
          />
          {/* Floating Products Button */}
          <button
            onClick={() => navigate("/products")}
            className="absolute top-7/8 left-147 hover:cursor-pointer transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition duration-300 hover:shadow-xl"
          >
            Shop Products
          </button>
        </div>
      </div>

      {/* 🛍️ Products Section */}


      <Footer />
    </div>
  );
}

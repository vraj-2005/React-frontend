import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  //  Fetch products from backend (MongoDB)
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
      const data = await res.json();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Map category aliases from URLs to backend categories
  const normalizeCategory = (cat) => {
    if (!cat) return "all";

    const lower = cat.trim().toLowerCase();
    const normalized = lower.replace(/[\s_]+/g, "-");

    const map = {
      "all": "all",
      "shirt": "shirt",
      "pant": "pant",
      "pants": "pant",
      "tshirt": "t-shirt",
      "t-shirt": "t-shirt",
      "t-shirts": "t-shirt",
      "kurtis": "kurtis",
      "kurti": "kurtis",
      "sarees": "sarees",
      "saree": "sarees",
      "western": "western-dress",
      "western-dress": "western-dress",
      "westerndress": "western-dress",
      "western-dresses": "western-dress",
      "women": "women",
      "men": "men",
    };

    if (map[normalized]) return map[normalized];
    if (map[lower]) return map[lower];

    // support values like 'western dress' from backend or any dash/space variants
    const alias = normalized.replace(/-/g, "");
    if (alias === "westerndress") return "western-dress";
    if (alias === "kurti") return "kurtis";
    if (alias === "saree") return "sarees";

    return lower;
  };

  // Handle URL category parameter
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(normalizeCategory(categoryParam));
    }
  }, [searchParams]);

  //  Filter products by search input and category
  useEffect(() => {
    let filtered = products;

    const selected = normalizeCategory(selectedCategory);

    if (selected !== "all") {
      filtered = filtered.filter((product) => {
        const productCatValue = product.category ? product.category.toString().trim().toLowerCase() : "";
        const normalizedProductCat = normalizeCategory(productCatValue);

        return normalizedProductCat === selected;
      });
    }

    // Filter by search query
    filtered = filtered.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredProducts(filtered);
  }, [search, selectedCategory, products]);

  //  Check if user is logged in
  const getUser = () => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  };

  //  Add product to cart (only if logged in)
  const addToCart = (product) => {
    const user = getUser();
    if (!user) {
      alert("Please sign in or register first!");
      navigate("/login");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((p) => p._id === product._id);

    let updatedCart;
    if (existing) {
      updatedCart = cart.map((p) =>
        p._id === product._id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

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

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6">Products</h2>

        {/* 🔍 Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* 🛍️ Category Filter */}
        <div className="mb-6">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <optgroup label="Men's Fashion">
              <option value="shirt">Shirts</option>
              <option value="pant">Pants</option>
              <option value="t-shirt">T-Shirts</option>
            </optgroup>
            <optgroup label="Women's Fashion">
              <option value="kurtis">Kurtis</option>
              <option value="sarees">Sarees</option>
              <option value="western-dress">Western Dresses</option>
            </optgroup>
          </select>
        </div>

        {/* 🛍️ Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white p-4 rounded shadow hover:shadow-lg transition flex flex-col"
              >
                <Link to={`/product/${product._id}`} className="block flex-1 border-b pb-2 mb-2">
                  <img
                    src={`${import.meta.env.VITE_API_URL}${product.image}`}
                    alt={product.name}
                    className="w-full h-64 object-contain rounded mb-4 bg-gray-50 hover:opacity-90 transition"
                  />
                  <h3 className="text-lg font-medium hover:text-blue-600 transition">{product.name}</h3>
                  {product.storeName && (
                    <p className="text-sm text-gray-500 mt-1">Sold by: {product.storeName}</p>
                  )}
                </Link>
                <div className="flex items-center space-x-1 mb-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm text-gray-600 font-medium">
                    {product.averageRating ? product.averageRating.toFixed(1) : "New"}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">
                    ({product.numReviews || 0})
                  </span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <p className="text-blue-500 font-bold text-xl">₹{product.price}</p>
                  <span className={`text-sm font-bold px-2 py-1 rounded ${
                    product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {product.stock > 0 ? `In Stock ${product.stock}` : "Out of Stock"}
                  </span>
                </div>

                <div className="flex gap-3 mt-auto">
                  <button
                    onClick={() => product.stock > 0 && addToCart(product)}
                    disabled={product.stock <= 0}
                    className={`flex-1 px-4 py-2 rounded transition font-medium ${
                      product.stock > 0 
                        ? "bg-blue-500 text-white hover:bg-blue-600 cursor-pointer" 
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                  </button>

                  <button
                    onClick={() => product.stock > 0 && buyNow(product)}
                    disabled={product.stock <= 0}
                    className={`flex-1 px-4 py-2 rounded transition font-medium ${
                      product.stock > 0 
                        ? "bg-green-500 text-white hover:bg-green-600 cursor-pointer" 
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600 col-span-full text-center">
              No products available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

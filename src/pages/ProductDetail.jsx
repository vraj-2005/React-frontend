import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      } else {
        alert("Product not found");
        navigate("/products");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const getUser = () => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  };

  const addToCart = () => {
    const user = getUser();
    if (!user) {
      alert("Please sign in or register first!");
      navigate("/login");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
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

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    fetch(`${import.meta.env.VITE_API_URL}/api/cart/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: user.email, items: updatedCart }),
    }).catch(err => console.error("Sync cart error", err));

    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("storage"));
    alert(`${product.name} added to cart!`);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const user = getUser();
    if (!user) {
      alert("Please log in to submit a review.");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          userName: user.name,
          rating,
          comment,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Review submitted successfully!");
        setComment("");
        setRating(5);
        fetchProduct(); // Refresh product to show new review
      } else {
        alert(data.message || "Failed to submit review");
      }
    } catch (error) {
      console.error("Submit review error:", error);
    }
  };

  const renderStars = (avg) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.round(avg) ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    ));
  };

  if (loading) return <div className="text-center py-20 text-xl">Loading...</div>;
  if (!product) return null;

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto py-12 px-4">
        {/* Product Details Section */}
        <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col md:flex-row gap-8 mb-12">
          <div className="flex-1">
            <img
              src={`${import.meta.env.VITE_API_URL}${product.image}`}
              alt={product.name}
              className="w-full h-auto object-contain rounded bg-gray-50"
            />
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-lg">{renderStars(product.averageRating || 0)}</span>
              <span className="text-gray-500">
                ({product.numReviews} review{product.numReviews !== 1 && "s"})
              </span>
            </div>
            <p className="text-2xl text-blue-600 font-semibold mb-6">₹{product.price}</p>
            
            {(product.size || product.color) && (
              <div className="mb-6 space-y-2">
                {product.size && <p><span className="font-semibold">Size:</span> {product.size}</p>}
                {product.color && <p><span className="font-semibold">Color:</span> {product.color}</p>}
              </div>
            )}
            
            <button
              onClick={addToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow transition w-full md:w-auto"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold mb-6 border-b pb-2">Customer Reviews</h3>
          
          <div className="mb-8">
            <h4 className="text-xl font-semibold mb-4">Write a Review</h4>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Rating</label>
                <select 
                  value={rating} 
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Good</option>
                  <option value={3}>3 - Average</option>
                  <option value={2}>2 - Poor</option>
                  <option value={1}>1 - Terrible</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Comment</label>
                <textarea
                  required
                  rows="3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                  placeholder="Share your experience..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
              >
                Submit Review
              </button>
            </form>
          </div>

          <div>
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-4">
                {product.reviews.map((rev, idx) => (
                  <div key={idx} className="border p-4 rounded bg-gray-50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-gray-800">{rev.userName}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(rev.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="mb-2">{renderStars(rev.rating)}</div>
                    <p className="text-gray-700">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

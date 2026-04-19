import React from "react";
import { useNavigate } from "react-router-dom";

export default function MerchantReviews() {
  const navigate = useNavigate();

  // Dummy reviews data
  const reviews = [
    {
      id: 1,
      customerName: "John Doe",
      productName: "Black Hoodie",
      rating: 5,
      comment: "Great quality hoodie! Fits perfectly and the material is comfortable.",
      date: "2024-01-15"
    },
    {
      id: 2,
      customerName: "Jane Smith",
      productName: "Blue T-Shirt",
      rating: 4,
      comment: "Nice product, good color. Delivery was fast.",
      date: "2024-01-12"
    },
    {
      id: 3,
      customerName: "Mike Johnson",
      productName: "Red Jacket",
      rating: 5,
      comment: "Excellent quality and styling. Highly recommended!",
      date: "2024-01-10"
    },
    {
      id: 4,
      customerName: "Sarah Wilson",
      productName: "White Sneakers",
      rating: 4,
      comment: "Good quality shoes, comfortable for daily wear.",
      date: "2024-01-08"
    }
  ];

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white shadow-md rounded p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">{review.customerName}</h3>
                  <p className="text-sm text-gray-600">Product: {review.productName}</p>
                </div>
                <div className="text-right">
                  <div className="text-yellow-500 text-lg mb-1">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </div>

              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500">No reviews yet.</p>
          </div>
        )}

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/merchant/dashboard")}
            className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
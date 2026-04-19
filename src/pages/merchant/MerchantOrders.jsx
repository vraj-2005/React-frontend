import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MerchantOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant/orders`);
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant/update-order/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        alert(`Order marked as ${newStatus}!`);
        fetchOrders(); // Refresh orders
      } else {
        alert("Failed to update order status");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Network error. Please try again.");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Customer Orders</h2>

        {orders.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">No orders found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white shadow-md rounded p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Order #{order._id.slice(-8)}</h3>
                    <p className="text-gray-600">Customer: {order.userName}</p>
                    <p className="text-gray-600">Email: {order.userEmail}</p>
                    <p className="text-gray-600">
                      Date: {new Date(order.orderDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">₹{order.totalPrice}</p>
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Items:</h4>
                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-2 bg-gray-50 rounded">
                        <img
                          src={`${import.meta.env.VITE_API_URL}${item.image}`}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            Quantity: {item.quantity} × ₹{item.price}
                          </p>
                        </div>
                        <p className="font-semibold">₹{item.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="mb-4 p-3 bg-blue-50 rounded">
                  <h4 className="font-semibold mb-1">Shipping Address:</h4>
                  <p className="text-sm">
                    {order.address.name}<br />
                    {order.address.street}, {order.address.city}, {order.address.state} - {order.address.zip}
                    <br />
                    📞 {order.address.phone}
                  </p>
                </div>

                {/* Action Buttons */}
                {order.status === "Pending" && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => updateOrderStatus(order._id, "Delivered")}
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                    >
                      Mark as Delivered
                    </button>
                  </div>
                )}
              </div>
            ))}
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
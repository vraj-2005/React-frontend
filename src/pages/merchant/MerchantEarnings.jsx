import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MerchantEarnings() {
  const [earnings, setEarnings] = useState(0);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEarnings();
  }, []);

  const fetchEarnings = async () => {
    try {
      const [earningsRes, ordersRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/api/merchant/earnings`),
        fetch(`${import.meta.env.VITE_API_URL}/api/merchant/orders`),
      ]);

      const earningsData = await earningsRes.json();
      const ordersData = await ordersRes.json();

      setEarnings(earningsData.totalEarnings || 0);
      setOrders(ordersData);
    } catch (error) {
      console.error("Error fetching earnings:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading earnings...</div>;

  const deliveredOrders = orders.filter(order => order.status === "Delivered");
  const pendingOrders = orders.filter(order => order.status === "Pending");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Earnings Dashboard</h2>

        {/* Earnings Summary */}
        <div className="bg-white shadow-md rounded p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Total Sales</h3>
          <p className="text-4xl font-bold text-green-600">₹{earnings}</p>
          <p className="text-gray-600 mt-2">
            From {deliveredOrders.length} completed orders
          </p>
        </div>

        {/* Order Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white shadow-md rounded p-6">
            <h3 className="text-lg font-semibold mb-2">Delivered Orders</h3>
            <p className="text-3xl font-bold text-green-600">{deliveredOrders.length}</p>
          </div>

          <div className="bg-white shadow-md rounded p-6">
            <h3 className="text-lg font-semibold mb-2">Pending Orders</h3>
            <p className="text-3xl font-bold text-yellow-600">{pendingOrders.length}</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white shadow-md rounded p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>

          {orders.length === 0 ? (
            <p className="text-gray-500">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 10).map((order) => (
                <div key={order._id} className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <p className="font-medium">Order #{order._id.slice(-8)}</p>
                    <p className="text-sm text-gray-600">{order.userName}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{order.totalPrice}</p>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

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
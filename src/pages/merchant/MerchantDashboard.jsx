import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MerchantDashboard() {
  const [merchant, setMerchant] = useState(null);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalEarnings: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Check if merchant is logged in
    const storedMerchant = JSON.parse(localStorage.getItem("merchant"));
    if (!storedMerchant) {
      navigate("/merchant/login");
      return;
    }
    setMerchant(storedMerchant);

    // Fetch stats
    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, earningsRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/api/merchant/products`),
        fetch(`${import.meta.env.VITE_API_URL}/api/merchant/orders`),
        fetch(`${import.meta.env.VITE_API_URL}/api/merchant/earnings`),
      ]);

      const products = await productsRes.json();
      const orders = await ordersRes.json();
      const earnings = await earningsRes.json();

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalEarnings: earnings.totalEarnings || 0,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("merchant");
    navigate("/merchant/login");
  };

  if (!merchant) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-md p-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Merchant Dashboard</h1>
            <p className="text-gray-600">Welcome, {merchant.storeName}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Products</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.totalProducts}</p>
          </div>

          <div className="bg-white p-6 rounded shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Orders</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalOrders}</p>
          </div>

          <div className="bg-white p-6 rounded shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Earnings</h3>
            <p className="text-3xl font-bold text-purple-600">₹{stats.totalEarnings}</p>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            onClick={() => navigate("/merchant/add-product")}
            className="bg-white p-6 rounded shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">Add Product</h3>
            <p className="text-gray-600">Add new clothing items to your store</p>
          </div>

          <div
            onClick={() => navigate("/merchant/products")}
            className="bg-white p-6 rounded shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">View Products</h3>
            <p className="text-gray-600">Manage your existing products</p>
          </div>

          <div
            onClick={() => navigate("/merchant/orders")}
            className="bg-white p-6 rounded shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">Orders</h3>
            <p className="text-gray-600">View and manage customer orders</p>
          </div>

          <div
            onClick={() => navigate("/merchant/earnings")}
            className="bg-white p-6 rounded shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">Earnings</h3>
            <p className="text-gray-600">View your sales and earnings</p>
          </div>

          <div
            onClick={() => navigate("/merchant/reviews")}
            className="bg-white p-6 rounded shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">Reviews</h3>
            <p className="text-gray-600">View customer reviews</p>
          </div>
        </div>
      </div>
    </div>
  );
}
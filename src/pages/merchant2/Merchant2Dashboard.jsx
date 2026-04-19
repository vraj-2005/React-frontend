import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Merchant2Dashboard() {
  const [merchant, setMerchant] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // Product form state
  const [productForm, setProductForm] = useState({
    name: "", price: "", stock: 10, category: "shirt"
  });
  const [productImage, setProductImage] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const storedMerchant = JSON.parse(localStorage.getItem("merchant2"));
    if (!storedMerchant) {
      navigate("/merchant2/login");
      return;
    }
    setMerchant(storedMerchant);
    fetchDashboardData(storedMerchant.id);
  }, [navigate]);

  const fetchDashboardData = async (merchantId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant2/dashboard/${merchantId}`);
      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("merchant2");
    navigate("/merchant2/login");
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("merchantId", merchant.id);
    formData.append("name", productForm.name);
    formData.append("price", productForm.price);
    formData.append("stock", productForm.stock);
    formData.append("category", productForm.category);
    if (productImage) {
      formData.append("image", productImage);
    }

    const url = editingProduct
      ? `${import.meta.env.VITE_API_URL}/api/merchant2/update-product/${merchant.id}/${editingProduct._id}`
      : `${import.meta.env.VITE_API_URL}/api/merchant2/add-product`;
    const method = editingProduct ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        body: formData,
      });

      if (response.ok) {
        alert(editingProduct ? "Product updated successfully!" : "Product added successfully!");
        handleCancelEdit();
        fetchDashboardData(merchant.id);
      } else {
        alert(editingProduct ? "Failed to update product" : "Failed to add product");
      }
    } catch (error) {
      console.error("Submit product error:", error);
      alert("Network error");
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price,
      stock: product.stock || 10,
      category: product.category || "shirt"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setProductForm({ name: "", price: "", stock: 10, category: "shirt" });
    setProductImage(null);
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant2/update-order/${merchant.id}/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        alert(`Order marked as ${status}!`);
        fetchDashboardData(merchant.id);
      } else {
        alert("Failed to update order");
      }
    } catch (error) {
      console.error("Update order error:", error);
      alert("Network error");
    }
  };

  const deleteProduct = async (productId) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant2/delete-product/${merchant.id}/${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Product deleted successfully!");
        fetchDashboardData(merchant.id);
      } else {
        alert("Failed to delete product");
      }
    } catch (error) {
      console.error("Delete product error:", error);
      alert("Network error");
    }
  };

  const addSampleData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant2/add-sample-data/${merchant.id}`, {
        method: "POST",
      });

      if (response.ok) {
        alert("Sample data added successfully!");
        fetchDashboardData(merchant.id);
      } else {
        alert("Failed to add sample data");
      }
    } catch (error) {
      console.error("Add sample data error:", error);
      alert("Network error");
    }
  };

  if (loading || !dashboardData) {
    return <div className="text-center mt-10">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-md p-4">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold">{merchant.storeName} Dashboard</h1>
            <p className="text-gray-600">Welcome back, {merchant.username}!</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex space-x-6">
            {["overview", "products", "orders", "earnings", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium transition ${activeTab === tab
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Total Products</h3>
              <p className="text-3xl font-bold text-blue-600">{dashboardData.totalProducts}</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Total Orders</h3>
              <p className="text-3xl font-bold text-green-600">{dashboardData.totalOrders}</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Pending Orders</h3>
              <p className="text-3xl font-bold text-yellow-600">{dashboardData.pendingOrders}</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Total Earnings</h3>
              <p className="text-3xl font-bold text-purple-600">₹{dashboardData.earnings}</p>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-6">
            {/* Add Product Form */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-bold mb-4">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="border p-2 rounded"
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  className="border p-2 rounded"
                  required
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  className="border p-2 rounded"
                  required
                />
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="border p-2 rounded bg-white"
                  required
                >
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
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProductImage(e.target.files[0])}
                  className="border p-2 rounded md:col-span-2"
                />
                <div className="md:col-span-2 flex gap-2">
                  <button
                    type="submit"
                    className={`flex-1 py-2 rounded transition ${editingProduct ? "bg-blue-500 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600"} text-white`}
                  >
                    {editingProduct ? "Update Product" : "Add Product"}
                  </button>
                  {editingProduct && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="flex-1 py-2 rounded bg-gray-500 text-white hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Products List */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-bold mb-4">Your Products</h2>
              {dashboardData.products.length === 0 ? (
                <p className="text-gray-500">No products yet. Add your first product above!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dashboardData.products.map((product, index) => (
                    <div key={index} className="border rounded p-4">
                      {product.image && (
                        <img
                          src={`${import.meta.env.VITE_API_URL}${product.image}`}
                          alt={product.name}
                          className="w-full h-64 object-contain rounded mb-4 bg-gray-50 hover:opacity-90 transition"
                        />
                      )}
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-blue-600 font-bold">₹{product.price}</p>
                      <p className={`text-sm font-bold mt-1 ${product.stock <= 5 ? "text-red-500" : "text-gray-500"}`}>
                        Stock: {product.stock || 0}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleEditClick(product)}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 flex-1"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(product._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 flex-1"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Customer Orders</h2>
            {dashboardData.orders.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No orders yet.</p>
                <button
                  onClick={addSampleData}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Add Sample Data
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {dashboardData.orders.map((order, index) => (
                  <div key={index} className="border rounded p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">Order #{order.orderId}</h3>
                        <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
                        <p className="text-sm text-gray-600">Email: {order.customerEmail}</p>
                        <p className="text-sm text-gray-600">
                          Date: {new Date(order.orderDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">₹{order.totalAmount}</p>
                        <span className={`px-2 py-1 rounded text-xs ${order.status === "Delivered"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                          }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h4 className="font-medium mb-2 border-b pb-1">Items:</h4>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4">
                            <img
                              src={`${import.meta.env.VITE_API_URL}${item.image}`}
                              alt={item.name}
                              className="w-12 h-14 object-fit rounded shadow-sm bg-gray-50"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-semibold">{item.name}</p>
                              <p className="text-xs text-gray-600">
                                {item.quantity} × ₹{item.price} = <span className="font-bold text-gray-800">₹{item.price * item.quantity}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {order.status === "Pending" && (
                      <button
                        onClick={() => updateOrderStatus(order._id, "Delivered")}
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                      >
                        Mark as Delivered
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "earnings" && (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Earnings Overview</h2>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600 mb-2">₹{dashboardData.earnings}</p>
              <p className="text-gray-600">Total Earnings from Delivered Orders</p>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded">
                <p className="text-2xl font-bold text-blue-600">{dashboardData.totalOrders}</p>
                <p className="text-sm text-gray-600">Total Orders</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded">
                <p className="text-2xl font-bold text-green-600">
                  {dashboardData.orders.filter(o => o.status === 'Delivered').length}
                </p>
                <p className="text-sm text-gray-600">Delivered Orders</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded">
                <p className="text-2xl font-bold text-yellow-600">{dashboardData.pendingOrders}</p>
                <p className="text-sm text-gray-600">Pending Orders</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
            {dashboardData.reviews.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No reviews yet.</p>
                <button
                  onClick={addSampleData}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Add Sample Reviews
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {dashboardData.reviews.map((review, index) => (
                  <div key={index} className="border rounded p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        {review.productImage && (
                          <img
                            src={`${import.meta.env.VITE_API_URL}${review.productImage}`}
                            alt={review.productName}
                            className="w-10 h-12 object-fit rounded"
                          />
                        )}
                        <div>
                          <h3 className="font-semibold">{review.customerName}</h3>
                          <p className="text-sm text-gray-600">Product: {review.productName}</p>
                        </div>
                      </div>
                      <div className="text-yellow-500">
                        {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{review.comment}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
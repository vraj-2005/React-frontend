import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [reportData, setReportData] = useState({ weekly: [], monthly: [] });
  const [form, setForm] = useState({ name: "", price: "", stock: 10, image: null });
  const [adminForm, setAdminForm] = useState({ username: "", email: "", password: "" });
  const [activeTab, setActiveTab] = useState("products");
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", category: "", price: "", stock: 0 });
  const [allOrders, setAllOrders] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  const fetchAdmins = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/get-admins`);
      const data = await res.json();
      setAdmins(data);
    } catch (error) {
      console.error("Error fetching admins:", error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/analytics`);
      const data = await res.json();
      setAnalytics(data);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  };
  const fetchReports = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/reports`);
      const data = await res.json();
      setReportData(data);
    } catch (error) {
      console.error("Error fetching reports:", error);
    }
  };

  const fetchAllOrders = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/orders`);
      const data = await res.json();
      setAllOrders(data);
    } catch (error) {
      console.error("Error fetching all orders:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchAdmins();
    fetchAnalytics();
    fetchReports();
    fetchAllOrders();
  }, []);

  // ✅ Add new product (with image file)
  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.image) {
      alert("All fields required!");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("category", form.category);
    formData.append("price", form.price);
    formData.append("stock", form.stock);
    formData.append("image", form.image);


    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/add-product`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Product added!");
        setForm({ name: "", category: "", price: "", stock: 10, image: null });
        fetchProducts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Add product error:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/delete-product/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        alert("Product deleted!");
        fetchProducts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // ✅ Open edit modal
  const handleEditClick = (product) => {
    setEditingProduct(product._id);
    setEditForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock || 0,
    });
  };

  // ✅ Save edited product
  const handleSaveEdit = async () => {
    if (!editForm.name || !editForm.category || !editForm.price) {
      alert("All fields required!");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/update-product/${editingProduct}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        }
      );

      const data = await res.json();
      if (res.ok) {
        alert("✅ Product updated!");
        setEditingProduct(null);
        fetchProducts();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  // ✅ Cancel edit
  const handleCancelEdit = () => {
    setEditingProduct(null);
    setEditForm({ name: "", category: "", price: "" });
  };

  // ✅ Add new admin
  const handleAddAdmin = async (e) => {
    e.preventDefault();

    if (!adminForm.username || !adminForm.email || !adminForm.password) {
      alert("Username, email and password required!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(adminForm.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/add-admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adminForm),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Admin added successfully!");
        setAdminForm({ username: "", email: "", password: "" });
        fetchAdmins();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Add admin error:", error);
    }
  };

  // ✅ Delete admin
  const handleDeleteAdmin = async (id) => {
    if (!window.confirm("Delete this admin?")) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/admin/delete-admin/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        alert("Admin deleted!");
        fetchAdmins();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Delete admin error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center text-red-600 mb-6">Admin Dashboard</h1>

      {/* 📑 Tab Navigation */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab("products")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${activeTab === "products"
            ? "bg-red-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
        >
          Manage Products
        </button>
        <button
          onClick={() => setActiveTab("admins")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${activeTab === "admins"
            ? "bg-red-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
        >
          Manage Admins
        </button>
        <button
          onClick={() => setActiveTab("analytics")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${activeTab === "analytics"
            ? "bg-red-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
        >
          Analytics
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${activeTab === "reports"
            ? "bg-red-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
        >
          Reports
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${activeTab === "orders"
            ? "bg-red-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
        >
          View Orders
        </button>
      </div>

      {/* 📦 PRODUCTS TAB */}
      {activeTab === "products" && (
        <div>
          {/* Add Product Form */}
          <form
            onSubmit={handleAddProduct}
            className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto mb-8"
            encType="multipart/form-data"
          >
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Add Product</h2>

            <input
              type="text"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
            />

            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select Category</option>
              <option value="shirt">Shirt</option>
              <option value="tshirt">T-Shirt</option>
              <option value="pant">Pant</option>
              <option value="Kurti">Kurti</option>
              <option value="Western Dress"> Dress</option>
              <option value="Saree">Saree</option>
            </select>

            <input
              type="number"
              placeholder="Price (₹)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
            />

            <input
              type="number"
              placeholder="Stock Quantity"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
            />

            {/* ✅ Image File Upload */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
              className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-red-400"
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
            >
              Add Product
            </button>
          </form>

          {/* Product List */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.length > 0 ? (
              products.map((p) => (
                <div key={p._id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg">
                  <img
                    src={`${import.meta.env.VITE_API_URL}${p.image}`}
                    alt={p.name}
                    className="w-full h-64 object-contain rounded mb-3 bg-gray-50"
                  />
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <h3 className="font-semibold text-lg text-amber-600">{p.category}</h3>
                  <p className="text-blue-500 font-medium mb-1">₹{p.price}</p>
                  <p className={`text-sm font-bold mb-2 ${p.stock <= 5 ? "text-red-500" : "text-gray-600"}`}>
                    Stock: {p.stock || 0}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-600 col-span-full text-center">No products yet.</p>
            )}
          </div>

          {/* Edit Modal */}
          {editingProduct && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full mx-4">
                <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

                <input
                  type="text"
                  placeholder="Product Name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-400"
                />

                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Shirt">Shirt</option>
                  <option value="Tshirt">T-Shirt</option>
                  <option value="Pant">Pant</option>
                  <option value="Kurti">Kurti</option>
                  <option value="Western Dress"> Dress</option>
                  <option value="Saree">Saree</option>
                </select>

                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                  className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="number"
                  placeholder="Stock"
                  value={editForm.stock}
                  onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })}
                  className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-blue-400"
                />

                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex-1 bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 👨‍💼 ADMINS TAB */}
      {activeTab === "admins" && (
        <div>
          {/* Add Admin Form */}
          <form
            onSubmit={handleAddAdmin}
            className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto mb-8"
          >
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Admin</h2>

            <input
              type="text"
              placeholder="Username"
              value={adminForm.username}
              onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
            />

            <input
              type="email"
              placeholder="Email"
              value={adminForm.email}
              onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-red-400"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={adminForm.password}
              onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
              className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-red-400"
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
            >
              Add Admin
            </button>
          </form>

          {/* Admin List */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Existing Admins</h2>
            {admins.length > 0 ? (
              <div className="space-y-4">
                {admins.map((admin) => (
                  <div
                    key={admin._id}
                    className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{admin.username}</h3>
                    </div>
                    <button
                      onClick={() => handleDeleteAdmin(admin._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center">No admins yet.</p>
            )}
          </div>
        </div>
      )}

      {/* 📊 ANALYTICS TAB */}
      {activeTab === "analytics" && (
        <div className="max-w-6xl mx-auto">
          {!analytics ? (
            <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl shadow-md">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mb-4"></div>
              <p className="text-gray-600 font-medium">Loading analytics data...</p>
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-gray-500 font-semibold mb-2">Total Users</h3>
                  <p className="text-3xl font-bold text-blue-600">{analytics.totalUsers}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-gray-500 font-semibold mb-2">Total Orders</h3>
                  <p className="text-3xl font-bold text-green-600">{analytics.totalOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-gray-500 font-semibold mb-2">Total Revenue</h3>
                  <p className="text-3xl font-bold text-purple-600">₹{analytics.totalRevenue}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-gray-500 font-semibold mb-2">Total Stock</h3>
                  <p className="text-3xl font-bold text-orange-600">{analytics.totalStock}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-gray-500 font-semibold mb-2">Canceled</h3>
                  <p className="text-3xl font-bold text-red-600">{analytics.canceledOrders}</p>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Line Chart */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold text-gray-700 mb-6 text-center">Revenue (Last 7 Days)</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={analytics.salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <RechartsTooltip />
                        <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Order Status Pie Chart */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold text-gray-700 mb-6 text-center">Order Status</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={analytics.orderStatusData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {analytics.orderStatusData.map((entry, index) => {
                            const COLORS = ["#f59e0b", "#10b981", "#ef4444"];
                            return <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />;
                          })}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* 🧾 REPORTS TAB */}
      {activeTab === "reports" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Product Sales Reports</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Weekly Report */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-blue-600 mb-4 border-b pb-2">Weekly Report (Last 7 Days)</h3>
              {reportData.weekly.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-500 border-b">
                        <th className="pb-2 text-sm">Customer</th>
                        <th className="pb-2 text-sm">Product</th>
                        <th className="pb-2 text-sm">Sold</th>
                        <th className="pb-2 text-sm">Revenue</th>
                        <th className="pb-2 text-sm text-right">Order Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.weekly.map((item, index) => (
                        <tr key={index} className="border-b last:border-0">
                          <td className="py-3 text-xs font-semibold text-gray-500 truncate max-w-[100px]">{item.userName}</td>
                          <td className="py-3 flex items-center gap-2">
                            <img
                              src={`${import.meta.env.VITE_API_URL}${item.image}`}
                              alt={item.name}
                              className="w-8 h-8 object-fit rounded shadow-sm"
                            />
                            <span className="font-medium text-gray-700 text-xs line-clamp-1">{item.name}</span>
                          </td>
                          <td className="py-3 text-xs font-semibold text-gray-600">{item.quantity}</td>
                          <td className="py-3 text-xs font-bold text-green-600">₹{item.revenue}</td>
                          <td className="py-3 text-right text-gray-500 text-[10px]">
                            {new Date(item.orderDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-10">No sales in the last 7 days.</p>
              )}
            </div>

            {/* Monthly Report */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-purple-600 mb-4 border-b pb-2">Monthly Report (Last 30 Days)</h3>
              {reportData.monthly.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-500 border-b">
                        <th className="pb-2 text-sm">Customer</th>
                        <th className="pb-2 text-sm">Product</th>
                        <th className="pb-2 text-sm">Sold</th>
                        <th className="pb-2 text-sm">Revenue</th>
                        <th className="pb-2 text-sm text-right">Order Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.monthly.map((item, index) => (
                        <tr key={index} className="border-b last:border-0">
                          <td className="py-3 text-xs font-semibold text-gray-500 truncate max-w-[100px]">{item.userName}</td>
                          <td className="py-3 flex items-center gap-2">
                            <img
                              src={`${import.meta.env.VITE_API_URL}${item.image}`}
                              alt={item.name}
                              className="w-8 h-8 object-fit rounded shadow-sm"
                            />
                            <span className="font-medium text-gray-700 text-xs line-clamp-1">{item.name}</span>
                          </td>
                          <td className="py-3 text-xs font-semibold text-gray-600">{item.quantity}</td>
                          <td className="py-3 text-xs font-bold text-green-600">₹{item.revenue}</td>
                          <td className="py-3 text-right text-gray-500 text-[10px]">
                            {new Date(item.orderDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-10">No sales in the last 30 days.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 📦 ORDERS TAB */}
      {activeTab === "orders" && (
        <div className="max-w-7xl mx-auto bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">All User Orders</h2>
            <button
              onClick={fetchAllOrders}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition"
            >
              🔄 Refresh Orders
            </button>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Date</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Order ID</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Customer</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Items</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Total</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500">Payment</th>
                <th className="p-3 text-xs uppercase font-bold text-gray-500 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {allOrders.length > 0 ? (
                allOrders.map((order) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-3 text-xs text-gray-600">
                      {new Date(order.orderDate).toLocaleDateString()}<br />
                      {new Date(order.orderDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="p-3 font-mono text-[10px] text-gray-500">#{order._id}</td>
                    <td className="p-3">
                      <p className="text-sm font-semibold">{order.userName || "Guest"}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[150px]">{order.userEmail}</p>
                    </td>
                    <td className="p-3">
                      <div className="max-w-[200px]">
                        {order.items.map((item, i) => (
                          <p key={i} className="text-xs text-gray-600 truncate">• {item.name} (x{item.quantity || 1})</p>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 font-bold text-blue-600 text-sm">₹{order.totalPrice}</td>
                    <td className="p-3">
                      <span className="text-[10px] bg-gray-100 px-2 py-1 rounded font-bold text-gray-600 uppercase">
                        {order.paymentMethod || "COD"}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${order.status === "Canceled" ? "bg-red-100 text-red-600" :
                          order.status === "Delivered" ? "bg-green-100 text-green-600" :
                            order.status === "Shipped" ? "bg-blue-100 text-blue-600" :
                              "bg-amber-100 text-amber-600"
                        }`}>
                        {order.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-20 text-gray-500 italic">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

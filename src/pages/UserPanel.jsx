import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderTracking from "./OrderTracking";


export default function UserPanel() {
  const [activeTab, setActiveTab] = useState("purchases");
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingOrder, setEditingOrder] = useState(null);
  const [editAddress, setEditAddress] = useState({ street: "", city: "", state: "", zip: "", phone: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || null;
    setUser(storedUser);

    // Fetch bookings from MongoDB if user is logged in
    if (storedUser && storedUser.email) {
      fetchBookings(storedUser.email);
    } else {
      // Fallback to localStorage if user not logged in
      const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(storedOrders.reverse());
      setLoading(false);
    }
  }, []);

  const fetchBookings = async (userEmail) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/${userEmail}`);

      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }

      const bookingsData = await response.json();

      // Convert MongoDB bookings to the order format we use
      const formattedOrders = bookingsData.map((booking) => ({
        _id: booking._id,
        id: booking._id,
        items: booking.items,
        address: booking.address,
        user: { name: booking.userName, email: booking.userEmail },
        date: booking.orderDate,
        totalPrice: booking.totalPrice,
        paymentMethod: booking.paymentMethod,
        status: booking.status,
      }));

      setOrders(formattedOrders);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    }
  };

  const isWithin24Hours = (orderDate) => {
    const orderTime = new Date(orderDate).getTime();
    const currentTime = new Date().getTime();
    const hoursElapsed = (currentTime - orderTime) / (1000 * 60 * 60);
    return hoursElapsed <= 24;
  };

  const getOrderStatus = (order) => {
    if (order.status === "Canceled" || order.status === "Delivered") return order.status;
    if (!isWithin24Hours(order.date)) return "Shipped";
    return order.status || "Pending";
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setEditAddress({
      street: order.address?.street || "",
      city: order.address?.city || "",
      state: order.address?.state || "",
      zip: order.address?.zip || "",
      phone: order.address?.phone || "",
    });
  };

  const saveEditedOrder = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/update/${editingOrder._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: { ...editingOrder.address, ...editAddress } }),
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.message || "Failed to update order");
        return;
      }

      alert("Order updated successfully!");
      setEditingOrder(null);
      if (user && user.email) fetchBookings(user.email);
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const clearOrders = () => {
    if (!window.confirm("Clear all orders from local storage?")) return;
    localStorage.removeItem("orders");
    setOrders([]);
  };

  const removeProduct = (orderIdx, itemIdx) => {
    if (!window.confirm("Remove this product from your purchase list?")) return;

    const order = orders[orderIdx];
    const bookingId = order._id || order.id;

    // Remove from MongoDB if it has _id
    if (order._id) {
      removeFromDatabase(order._id);
    }

    const updatedOrders = orders.map((order, idx) => {
      if (idx === orderIdx) {
        // Remove the item from this order
        const itemsToDisplay = order.items || (order.item ? [order.item] : []);
        const updatedItems = itemsToDisplay.filter((_, i) => i !== itemIdx);

        // If no items left in order, remove the entire order
        if (updatedItems.length === 0) {
          return null;
        }

        // Update order with remaining items
        return {
          ...order,
          items: updatedItems,
          item: undefined
        };
      }
      return order;
    }).filter(order => order !== null);

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders.reverse()));
  };

  const removeFromDatabase = async (bookingId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/delete/${bookingId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete booking");
      }

      console.log("Booking deleted from database");
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  const cancelOrder = async (orderIdx) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    const order = orders[orderIdx];
    const bookingId = order._id || order.id;

    if (bookingId && order._id) {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/cancel/${bookingId}`, {
          method: "PUT",
        });

        if (!response.ok) {
          const errData = await response.json();
          alert(errData.message || "Failed to cancel order");
          return;
        }

        alert("Your order has been canceled successfully and your payment will be refunded to your bank account.");
        if (user && user.email) {
          fetchBookings(user.email);
        }
      } catch (error) {
        console.error("Error canceling order:", error);
      }
    } else {
      alert("Your order has been canceled successfully and your payment will be refunded to your bank account.");
      const updatedOrders = orders.filter((_, idx) => idx !== orderIdx);
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders.reverse()));
    }
  };

  return (
    <div className="h-100vh bg-gray-100">
      <div className="max-w-5xl mx-auto py-12 h-100vh px-4"
      >
        <h1 className="text-3xl font-bold mb-6">My Account</h1>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab("purchases")}
            className={`px-5 py-2 rounded ${activeTab === "purchases" ? "bg-blue-600 text-white" : "bg-white"
              }`}
          >
            Purchases
          </button>
          {/* <button
            onClick={() => setActiveTab("tracking")}
            className={`px-5 py-2 rounded ${activeTab === "tracking" ? "bg-blue-600 text-white" : "bg-white"
              }`}
          >
            Track Orders
          </button> */}
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-5 py-2 rounded ${activeTab === "profile" ? "bg-blue-600 text-white" : "bg-white"
              }`}
          >
            Profile
          </button>
        </div>

        {activeTab === "purchases" && (
          <div className="bg-white rounded shadow p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Purchased Items</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(-1)}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  Back
                </button>
              </div>
            </div>

            {loading ? (
              <p className="text-center text-gray-600">Loading your purchases...</p>
            ) : orders.length === 0 ? (
              <p className="text-center text-gray-600">No purchases yet.</p>
            ) : (
              <div className="space-y-6">
                {orders.map((order, orderIdx) => {
                  const status = getOrderStatus(order);
                  const canAct = status === "Pending";

                  return (
                    <div key={orderIdx} className="border rounded-xl p-6 bg-gray-50 hover:shadow-md transition">
                      <div className="flex flex-wrap justify-between items-start mb-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Order ID</p>
                          <p className="font-mono text-sm">#{order._id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Date</p>
                          <p className="text-sm">{new Date(order.date).toLocaleDateString()} {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
                          <p className="font-bold text-blue-600">₹{order.totalPrice}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Status</p>
                          <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${status === "Canceled" ? "bg-red-100 text-red-600" :
                            status === "Delivered" ? "bg-green-100 text-green-600" :
                              status === "Shipped" ? "bg-blue-100 text-blue-600" :
                                "bg-amber-100 text-amber-600"
                            }`}>
                            {status}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Payment</p>
                          <p className="text-sm font-medium uppercase">{order.paymentMethod || "COD"}</p>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 py-4">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-3">Items</p>
                        <div className="space-y-3">
                          {order.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-center gap-4">
                              <img
                                src={`${import.meta.env.VITE_API_URL}${item.image}`}
                                alt={item.name}
                                className="w-12 h-12 object-fit rounded shadow-sm"
                              />
                              <div className="flex-1">
                                <p className="text-sm font-semibold">{item.name}</p>
                                <p className="text-xs text-gray-500">Qty: {item.quantity} | Price: ₹{item.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-4 flex flex-wrap gap-3">
                        {canAct && (
                          <>
                            <button
                              onClick={() => handleEditOrder(order)}
                              className="bg-white border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition text-sm font-bold"
                            >
                              Edit Shipping Info
                            </button>
                            <button
                              onClick={() => cancelOrder(orderIdx)}
                              className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition text-sm font-bold"
                            >
                              Cancel Order
                            </button>
                          </>
                        )}
                        {!canAct && status !== "Canceled" && (
                          <p className="text-xs text-gray-500 italic">This order is already processed and cannot be edited or canceled.</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Edit Order Modal */}
        {editingOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
              <h2 className="text-2xl font-bold mb-6">Edit Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Street Address</label>
                  <input
                    type="text"
                    value={editAddress.street}
                    onChange={(e) => setEditAddress({ ...editAddress, street: e.target.value })}
                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">City</label>
                    <input
                      type="text"
                      value={editAddress.city}
                      onChange={(e) => setEditAddress({ ...editAddress, city: e.target.value })}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Zip Code</label>
                    <input
                      type="text"
                      value={editAddress.zip}
                      onChange={(e) => setEditAddress({ ...editAddress, zip: e.target.value })}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={editAddress.phone}
                    onChange={(e) => setEditAddress({ ...editAddress, phone: e.target.value })}
                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button
                  onClick={saveEditedOrder}
                  className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition active:scale-95"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditingOrder(null)}
                  className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "tracking" && (
          <div className="bg-transparent rounded w-full">
            <OrderTracking />
          </div>
        )}

        {activeTab === "profile" && (
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-xl font-semibold mb-4">User Details</h2>
            {user ? (
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border px-3 py-2 text-left">Field</th>
                      <th className="border px-3 py-2 text-left">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border px-3 py-2 font-medium">Name</td>
                      <td className="border px-3 py-2">{user.name}</td>
                    </tr>
                    <tr>
                      <td className="border px-3 py-2 font-medium">Email</td>
                      <td className="border px-3 py-2">{user.email}</td>
                    </tr>
                    {/* <tr>
                      <td className="border px-3 py-2 font-medium">(Note)</td>
                      <td className="border px-3 py-2 text-sm text-gray-600">Password is not shown for security.</td>
                    </tr> */}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600">No user logged in.</p>
            )}
          </div>
        )}
      </div>
      <footer className="bg-gray-800 h-20 text-gray-200 py-8 mt-80 fixed bottom-0 w-full">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-center md:text-left">&copy; 2025 Urban Fusion. All rights reserved.</p>

          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

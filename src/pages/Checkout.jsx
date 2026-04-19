import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [activeAddress, setActiveAddress] = useState(null);
  const navigate = useNavigate();

  // Shipping information state
  const [shippingInfo, setShippingInfo] = useState({
    username: "",
    email: "",
    streetAddress: "",
    city: "",
    pincode: "",
  });

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState("");

  // Card details state
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expirationDate: "",
    cvv: "",
  });

  // UPI ID state
  const [upiId, setUpiId] = useState("");
  const [upiPaid, setUpiPaid] = useState(false);

  // Order confirmation state
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Load items and address
  useEffect(() => {
    // Load single-item checkout (buyNowItem) or multi-item checkout (buyNowItems)
    const product = JSON.parse(localStorage.getItem("buyNowItem"));
    const productList = JSON.parse(localStorage.getItem("buyNowItems")) || [];
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (product) {
      setItems([product]);
    } else if (productList && productList.length > 0) {
      setItems(productList);
    } else if (cart.length > 0) {
      setItems(cart);
    } else {
      return;
    }

    // Load active address
    const addresses = JSON.parse(localStorage.getItem("addresses")) || [];
    const active = addresses.find((a) => a.isActive);
    setActiveAddress(active);

    // Pre-fill shipping info from active address if available
    if (active) {
      setShippingInfo({
        username: active.name || "",
        email: "",
        streetAddress: active.street,
        city: active.city,
        pincode: active.zip,
      });
    }
  }, []);

  // Handle shipping info changes
  const handleShippingChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  // Handle card details changes
  const handleCardChange = (e) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  // Calculate total price
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // Validate shipping info
  const validateShipping = () => {
    const { username, email, streetAddress, city, pincode } = shippingInfo;
    return username && email && streetAddress && city && pincode;
  };

  // Validate payment details
  const validatePayment = () => {
    if (paymentMethod === "card") {
      const { cardNumber, expirationDate, cvv } = cardDetails;
      return cardNumber && expirationDate && cvv;
    } else if (paymentMethod === "upi") {
      return upiId && upiPaid;
    } else if (paymentMethod === "cod") {
      return true;
    }
    return false;
  };

  // Proceed to payment
  const proceedToPay = async () => {
    if (!validateShipping()) {
      alert("Please fill in all shipping information!");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    if (!validatePayment()) {
      if (paymentMethod === "upi" && !upiPaid) {
        alert("Please complete UPI payment by clicking 'Mark UPI Payment Completed' first.");
      } else {
        alert("Please fill in all payment details!");
      }
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user")) || null;

      if (!user || !user.email) {
        alert("Please login before placing an order");
        navigate("/login");
        return;
      }

      // Simulate payment processing
      alert(`Processing ${paymentMethod} payment...`);

      // Save to MongoDB Bookings collection
      const bookingData = {
        userEmail: user.email,
        userName: user.name,
        items: items,
        shippingInfo: shippingInfo,
        paymentMethod: paymentMethod,
        totalPrice: totalPrice,
        orderDate: new Date(),
        upiId: paymentMethod === "upi" ? upiId : undefined,
        upiPaid: paymentMethod === "upi" ? upiPaid : false,
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Booking error response:", result);
        throw new Error(result.message || "Failed to save booking");
      }

      console.log("Booking saved successfully:", result);

      // Also save to localStorage for offline support
      const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
      const newOrder = {
        id: Date.now(),
        items: items,
        shippingInfo: shippingInfo,
        paymentMethod: paymentMethod,
        totalPrice: totalPrice,
        user: { name: user.name, email: user.email },
        upiId: paymentMethod === "upi" ? upiId : undefined,
        upiPaid: paymentMethod === "upi" ? upiPaid : false,
        date: new Date().toISOString(),
      };

      storedOrders.push(newOrder);
      localStorage.setItem("orders", JSON.stringify(storedOrders));

      // Clear cart and buyNow items
      localStorage.removeItem("buyNowItem");
      localStorage.removeItem("buyNowItems");
      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));

      // Set order details for bill generation
      setOrderDetails(newOrder);
      setOrderPlaced(true);

    } catch (err) {
      console.error("Order placement error:", err);
      alert("There was a problem placing your order. Please try again.");
    }
  };

  // Cancel purchase
  const cancelPurchase = () => {
    localStorage.removeItem("buyNowItem");
    localStorage.removeItem("buyNowItems");
    navigate("/");
  };

  if (items.length === 0) {
    return <p className="text-center mt-10">No items selected for purchase.</p>;
  }

  if (orderPlaced && orderDetails) {
    // Order confirmation and bill
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="bg-white shadow-md rounded p-6 w-full max-w-2xl">
          <h2 className="text-2xl font-bold mb-4 text-center text-green-600">Order Confirmed!</h2>
          <p className="text-center mb-6 text-gray-700">Thank you for your purchase. Your order has been placed successfully.</p>

          <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 text-green-800 px-6 py-4 rounded-xl flex items-center justify-center mb-8 shadow-sm">
            <span className="text-3xl mr-3 animate-bounce">🚚</span>
            <span className="font-bold text-lg tracking-wide">Your order will be delivered in 4-5 working days!</span>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-lg font-semibold mb-2">Order Details</h3>
            <p><strong>Order ID:</strong> #{orderDetails.id}</p>
            <p><strong>Date:</strong> {new Date(orderDetails.date).toLocaleString()}</p>
            <p><strong>Payment Method:</strong> {orderDetails.paymentMethod.toUpperCase()}</p>
            {orderDetails.paymentMethod === "upi" && (
              <p><strong>UPI ID:</strong> {orderDetails.upiId}</p>
            )}
            {orderDetails.paymentMethod === "upi" && (
              <p><strong>UPI payment status:</strong> {orderDetails.upiPaid ? "Paid" : "Pending"}</p>
            )}
          </div>

          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
            <p><strong>Username:</strong> {orderDetails.shippingInfo.username}</p>
            <p><strong>Email:</strong> {orderDetails.shippingInfo.email}</p>
            <p><strong>Address:</strong> {orderDetails.shippingInfo.streetAddress}, {orderDetails.shippingInfo.city} - {orderDetails.shippingInfo.pincode}</p>
          </div>

          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Items Ordered</h3>
            {orderDetails.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity || 1}</p>
                </div>
                <p className="font-semibold">₹{item.price * (item.quantity || 1)}</p>
              </div>
            ))}
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between items-center font-bold">
                <p>Total Amount:</p>
                <p>₹{orderDetails.totalPrice}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/user-panel")}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
            >
              View My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="bg-white shadow-md rounded p-6 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

        {/* Items Summary */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center mb-2 p-2 border rounded">
              <div className="flex items-center">
                <img
                  src={`${import.meta.env.VITE_API_URL}${item.image}`}
                  alt={item.name}
                  className="w-16 h-16 object-fit rounded mr-4"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity || 1}</p>
                </div>
              </div>
              <p className="font-semibold">₹{item.price * (item.quantity || 1)}</p>
            </div>
          ))}
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between items-center font-bold text-lg">
              <p>Total:</p>
              <p>₹{totalPrice}</p>
            </div>
          </div>
        </div>

        {/* Shipping Information */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
          <div className="grid grid-cols-1 gap-4">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={shippingInfo.username}
              onChange={handleShippingChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={shippingInfo.email}
            onChange={handleShippingChange}
            className="border p-2 rounded w-full mt-2"
            required
          />
          <input
            type="text"
            name="streetAddress"
            placeholder="Street Address"
            value={shippingInfo.streetAddress}
            onChange={handleShippingChange}
            className="border p-2 rounded w-full mt-2"
            required
          />
          <div className="grid grid-cols-2 gap-4 mt-2">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={shippingInfo.city}
              onChange={handleShippingChange}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={shippingInfo.pincode}
              onChange={handleShippingChange}
              className="border p-2 rounded"
              required
            />
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-2"
              />
              Credit/Debit Card
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="paymentMethod"
                value="upi"
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-2"
              />
              UPI
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-2"
              />
              Cash on Delivery
            </label>
          </div>
        </div>

        {/* Card Details */}
        {paymentMethod === "card" && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Card Details</h3>
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={cardDetails.cardNumber}
              onChange={handleCardChange}
              className="border p-2 rounded w-full mb-2"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="expirationDate"
                placeholder="MM/YY"
                value={cardDetails.expirationDate}
                onChange={handleCardChange}
                className="border p-2 rounded"
                required
              />
              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                value={cardDetails.cvv}
                onChange={handleCardChange}
                className="border p-2 rounded"
                required
              />
            </div>
          </div>
        )}

        {/* UPI Details */}
        {paymentMethod === "upi" && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">UPI Details</h3>
            <input
              type="text"
              name="upiId"
              placeholder="UPI ID (e.g., user@upi)"
              value={upiId}
              onChange={(e) => {
                setUpiId(e.target.value);
                setUpiPaid(false);
              }}
              className="border p-2 rounded w-full"
              required
            />

            <div className="mt-4 bg-gray-50 rounded p-4 border">
              <p className="mb-2 text-sm text-gray-600">
                Scan this demo QR code in your UPI app (or click to simulate payment).
              </p>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
                  `upi://pay?pa=${upiId || "example@upi"}&pn=ShopWeb+Demo&tr=ORDER${Date.now()}&am=${totalPrice}&cu=INR`
                )}`}
                alt="UPI QR Code"
                className="w-44 h-44 mx-auto rounded shadow-sm border"
              />
              <p className="mt-2 text-center text-xs text-gray-500">
                Demo UPI QR with ID: <strong>{upiId || "example@upi"}</strong>
              </p>
              <button
                onClick={() => {
                  if (!upiId) {
                    alert("Please enter UPI ID first.");
                    return;
                  }
                  setUpiPaid(true);
                  alert("UPI payment marked as completed. You can now place the order.");
                }}
                className={`mt-3 w-full py-2 rounded text-white ${upiPaid ? "bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}
              >
                {upiPaid ? "UPI Paid ✓" : "Mark UPI Payment Completed"}
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={proceedToPay}
            className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Place Order
          </button>
          <button
            onClick={cancelPurchase}
            className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            Cancel
          </button>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="w-full mt-4 bg-gray-300 text-black py-2 rounded hover:bg-gray-400 transition"
        >
          Back
        </button>
      </div>
    </div>
  );
}







// // import React, { useContext, useState, useEffect } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import { ShopContext } from '../context/ShopContext';
// // import { toast } from 'react-toastify';

// // const Checkout = () => {
// //   const { cart, getCartTotal, clearCart, user } = useContext(ShopContext);
// //   const navigate = useNavigate();
  
// //   const [formData, setFormData] = useState({
// //     firstName: '',
// //     lastName: '',
// //     email: '',
// //     address: '',
// //     city: '',
// //     postalCode: '',
// //     cardNumber: '',
// //     expiryDate: '',
// //     cvv: ''
// //   });

// //   const total = getCartTotal();
// //   const finalTotal = (total + total * 0.05).toFixed(0);

// //   useEffect(() => {
// //     if (!user) {
// //       toast.error('You need to be logged in to checkout');
// //       navigate('/login');
// //     } else if (cart.length === 0) {
// //       navigate('/cart');
// //     }
// //   }, [user, cart, navigate]);

// //   if (!user || cart.length === 0) {
// //     return null;
// //   }

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleCheckout = (e) => {
// //     e.preventDefault();
// //     // Dummy validation
// //     if (!formData.firstName || !formData.address || !formData.cardNumber) {
// //       toast.error('Please fill in all required fields');
// //       return;
// //     }

// //     toast.success('Order placed successfully! Redirecting...');
    
// //     setTimeout(() => {
// //       clearCart();
// //       navigate('/');
// //     }, 2000);
// //   };

// //   return (
// //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 bg-gray-50 dark:bg-gray-900 transition-colors">
// //       <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 text-center md:text-left">Checkout</h1>
      
// //       <div className="flex flex-col lg:flex-row gap-8">
// //         {/* Form Container */}
// //         <div className="flex-1 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
// //           <form onSubmit={handleCheckout} className="space-y-8">
// //             {/* Delivery Form */}
// //             <div>
// //               <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
// //                 Shipping Information
// //               </h2>
// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name *</label>
// //                   <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
// //                   <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //                 <div className="sm:col-span-2">
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
// //                   <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //                 <div className="sm:col-span-2">
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street Address *</label>
// //                   <input type="text" name="address" required value={formData.address} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Town / City *</label>
// //                   <input type="text" name="city" required value={formData.city} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Postal Code *</label>
// //                   <input type="text" name="postalCode" required value={formData.postalCode} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500" />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Payment Dummy */}
// //             <div>
// //               <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
// //                 Payment Details
// //               </h2>
// //               <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 mb-4 flex items-center justify-between">
// //                 <span className="font-semibold text-gray-800 dark:text-gray-200">Credit/Debit Card</span>
// //                 <div className="flex space-x-2">
// //                   <div className="w-8 h-5 bg-blue-600 rounded"></div>
// //                   <div className="w-8 h-5 bg-red-500 rounded"></div>
// //                 </div>
// //               </div>

// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <div className="sm:col-span-2">
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Card Number *</label>
// //                   <input type="text" placeholder="XXXX XXXX XXXX XXXX" name="cardNumber" required value={formData.cardNumber} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 font-mono tracking-widest" />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiration Date *</label>
// //                   <input type="text" placeholder="MM/YY" name="expiryDate" required value={formData.expiryDate} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 font-mono" />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CVV *</label>
// //                   <input type="password" placeholder="XXX" name="cvv" required value={formData.cvv} onChange={handleChange} className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 font-mono" />
// //                 </div>
// //               </div>
// //             </div>

// //             <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform active:scale-95 text-lg">
// //               Place Order (₹{finalTotal})
// //             </button>
// //           </form>
// //         </div>

// //         {/* Order Summary Sidebar */}
// //         <div className="w-full lg:w-96">
// //           <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 sticky top-24">
// //             <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
// //               Your Order
// //             </h2>
// //             <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
// //               {cart.map((item) => (
// //                 <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center bg-white dark:bg-gray-700 p-2 rounded-lg text-sm">
// //                   <div className="flex items-center">
// //                     <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded mr-3" />
// //                     <div>
// //                       <p className="font-semibold text-gray-900 dark:text-white line-clamp-1">{item.name}</p>
// //                       <p className="text-gray-500 dark:text-gray-400 text-xs">Qty: {item.quantity} | Size: {item.selectedSize}</p>
// //                     </div>
// //                   </div>
// //                   <span className="font-bold text-gray-900 dark:text-white shrink-0">₹{item.price * item.quantity}</span>
// //                 </div>
// //               ))}
// //             </div>
            
// //             <div className="border-t border-gray-300 dark:border-gray-600 pt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
// //                <div className="flex justify-between"><span>Subtotal:</span> <span>₹{total}</span></div>
// //                <div className="flex justify-between"><span>Tax (5%):</span> <span>₹{(total * 0.05).toFixed(0)}</span></div>
// //                <div className="flex justify-between font-bold text-lg text-gray-900 dark:text-white mt-4 border-t border-gray-300 dark:border-gray-600 pt-4">
// //                  <span>Total:</span> <span>₹{finalTotal}</span>
// //                </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Checkout;

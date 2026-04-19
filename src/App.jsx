import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import CategoryDetail from "./pages/CategoryDetail";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import Checkout from "./pages/Checkout";
import Address from "./pages/Address";
import UserPanel from "./pages/UserPanel";
import About from "./pages/About";
import Wishlist from "./pages/Wishlist";
import ProductDetail from "./pages/ProductDetail";
// Merchant Components
import MerchantLogin from "./pages/merchant/MerchantLogin";
import MerchantSignup from "./pages/merchant/MerchantSignup";
import MerchantDashboard from "./pages/merchant/MerchantDashboard";
import AddProduct from "./pages/merchant/AddProduct";
import ViewProducts from "./pages/merchant/ViewProducts";
import MerchantOrders from "./pages/merchant/MerchantOrders";
import MerchantEarnings from "./pages/merchant/MerchantEarnings";
import MerchantReviews from "./pages/merchant/MerchantReviews";

// Merchant2 Components (Simplified)
import Merchant2Login from "./pages/merchant2/Merchant2Login";
import Merchant2Signup from "./pages/merchant2/Merchant2Signup";
import Merchant2Dashboard from "./pages/merchant2/Merchant2Dashboard";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:categoryId" element={<CategoryDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-register" element={<AdminRegister />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/address" element={<Address />} />
        <Route path="/user-panel" element={<UserPanel />} />

        {/* Merchant Routes */}
        <Route path="/merchant/signup" element={<MerchantSignup />} />
        <Route path="/merchant/login" element={<MerchantLogin />} />
        <Route path="/merchant/dashboard" element={<MerchantDashboard />} />
        <Route path="/merchant/add-product" element={<AddProduct />} />
        <Route path="/merchant/products" element={<ViewProducts />} />
        <Route path="/merchant/orders" element={<MerchantOrders />} />
        <Route path="/merchant/earnings" element={<MerchantEarnings />} />
        <Route path="/merchant/reviews" element={<MerchantReviews />} />

        {/* Merchant2 Routes (Simplified) */}
        <Route path="/merchant2/signup" element={<Merchant2Signup />} />
        <Route path="/merchant2/login" element={<Merchant2Login />} />
        <Route path="/merchant2/dashboard" element={<Merchant2Dashboard />} />
      </Routes>
    </Router>
  );
}

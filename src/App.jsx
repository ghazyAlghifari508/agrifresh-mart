import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SellerDashboard from "./pages/SellerDashboard";
import Education from "./pages/Education";
import BuyerProfile from "./pages/BuyerProfile";
import SellerProducts from "./pages/SellerProducts";
import SellerOrders from "./pages/SellerOrders";
import Chat from "./pages/Chat";

import SellerLayout from "./components/SellerLayout";
import SellerAnalytics from "./pages/SellerAnalytics";
import SellerSettings from "./pages/SellerSettings";

import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVerifikasi from "./pages/AdminVerifikasi";
import AdminKomplain from "./pages/AdminKomplain";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Application Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="harga" element={<Pricing />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="edukasi" element={<Education />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="profile" element={<BuyerProfile />} />
          <Route path="chat" element={<Chat />} />
        </Route>

        {/* Seller Dashboard Layout */}
        <Route path="/seller" element={<SellerLayout />}>
          <Route path="dashboard" element={<SellerDashboard />} />
          <Route path="products" element={<SellerProducts />} />
          <Route path="orders" element={<SellerOrders />} />
          <Route path="analytics" element={<SellerAnalytics />} />
          <Route path="settings" element={<SellerSettings />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="verifikasi" element={<AdminVerifikasi />} />
          <Route path="komplain" element={<AdminKomplain />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { Routes, Route, useLocation } from "react-router-dom";
import "./index.css";

import Navbar from "@/components/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "@/pages/Home";
import ProductPage from "@/pages/ProductPage";
import Cart from "@/pages/Cart";
import Wishlist from "./pages/Wishlist";
import BuyNow from "./pages/BuyNow";

import Helmets from "./pages/Helmets";
import Jackets from "./pages/Jackets";
import Gloves from "./pages/Gloves";
import Luggage from "./pages/Luggage";

import Axor from "@/pages/helmets/Axor";
import SMK from "@/pages/helmets/SMK";
import Vega from "@/pages/helmets/Vega";

import Viaterra from "./pages/Jackets/viaterra";
import Mototorque from "./pages/Jackets/mototorque";
import KordaJackets from "./pages/Jackets/korda";

import KordaGloves from "./pages/Gloves/Korda";
import RaidaGloves from "./pages/Gloves/Raida";

import Saddlebags from "./pages/Luggage/Saddle-Bags";
import Tailbags from "./pages/Luggage/Tail-bags";

import About from "@/pages/About/About";
import Contact from "@/pages/Contact/Contact";

import Checkout from "@/pages/Checkout/Checkout";
import OrderSuccess from "@/pages/OrderSuccess/OrderSuccess";
import MyOrders from "./pages/MyOrders";

/* ================= ADMIN ================= */

import AdminLayout from "@/admin/AdminLayout";
import AdminDashboard from "@/admin/AdminDashboard";
import AdminProducts from "@/admin/AdminProducts";
import AdminOrders from "@/admin/AdminOrders";
import AdminCoupons from "@/admin/AdminCoupons";
import AdminLogin from "@/admin/AdminLogin";
import AdminCarousel from "@/admin/AdminCarousel";
import AdminShowcase from "@/admin/AdminShowcase";

import AdminRoute from "@/components/AdminRoute";

const App = () => {

  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>

        {/* ================= USER ROUTES ================= */}

        <Route path="/" element={<Home />} />

        <Route path="/product/:id" element={<ProductPage />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/buy-now" element={<BuyNow />} />

        <Route path="/Helmets" element={<Helmets />} />
        <Route path="/Jackets" element={<Jackets />} />
        <Route path="/Gloves" element={<Gloves />} />
        <Route path="/Luggage" element={<Luggage />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Helmet Brands */}

        <Route path="/helmets/axor" element={<Axor />} />
        <Route path="/helmets/smk" element={<SMK />} />
        <Route path="/helmets/vega" element={<Vega />} />

        {/* Jacket Brands */}

        <Route path="/jackets/viaterra" element={<Viaterra />} />
        <Route path="/jackets/mototorque" element={<Mototorque />} />
        <Route path="/jackets/korda" element={<KordaJackets />} />

        {/* Gloves */}

        <Route path="/Gloves/Korda" element={<KordaGloves />} />
        <Route path="/Gloves/Raida" element={<RaidaGloves />} />

        {/* Luggage */}

        <Route path="/Luggage/Saddle-Bags" element={<Saddlebags />} />
        <Route path="/Luggage/Tail-bags" element={<Tailbags />} />

        {/* Checkout */}

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />

        {/* User Orders */}

        <Route path="/my-orders" element={<MyOrders />} />

        {/* ================= ADMIN ROUTES ================= */}

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >

          <Route index element={<AdminDashboard />} />

          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="carousel" element={<AdminCarousel />} />
          <Route path="showcase" element={<AdminShowcase />} />

        </Route>

      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
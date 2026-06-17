import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import WhatsAppButton from "./components/WhatsAppButton";
import LiveChatButton from "./components/LiveChatButton";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import Search from "./pages/Search";
import Logout from "./pages/Logout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Delivery from "./pages/Delivery";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminDashboard from "./pages/AdminDashboard";
function App() {
  const [token, setToken] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
  }, []);

  return (
    <BrowserRouter>

      <div className="flex flex-col min-h-screen">

        <Navbar />

        <div className="flex-1">

          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />

            {/* LOGIN */}
            <Route
              path="/login"
              element={<Login />}
            />

            {/* REGISTER */}
            <Route
              path="/register"
              element={<Register />}
            />

            {/* CART (protected) */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            {/* ORDERS (protected optional) */}
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route path="/admin/users" element={<AdminUsers />}/>
            <Route path="/admin/reports" element={<AdminReports />}/>
            <Route path="/admin/products" element={<Admin />}/>
            <Route path="/success" element={<Success />} />
            <Route path="/cancel" element={<Cancel />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />}/>
          </Routes>

        </div>

        <Footer />

      </div>

      {/* WHATSAPP BUTTON */}
      <WhatsAppButton />
       <LiveChatButton />

    </BrowserRouter>
  );
}

export default App;
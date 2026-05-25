import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import Admin from "./pages/Admin";
import Search from "./pages/Search";
import Logout from "./pages/Logout";

function App() {

  const [token, setToken] = useState("");

  useEffect(() => {

    const savedToken =
      localStorage.getItem("token");

    setToken(savedToken);

  }, []);

  return (

    <BrowserRouter>

      <div className="flex flex-col min-h-screen">

        <Navbar />

        <div className="flex-1">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/search"
              element={<Search />}
            />

            {/* LOGIN */}
            <Route
              path="/login"
              element={
                token
                  ? <Navigate to="/" />
                  : <Login />
              }
            />

            {/* REGISTER */}
            <Route
              path="/register"
              element={
                token
                  ? <Navigate to="/" />
                  : <Register />
              }
            />

            {/* ADMIN */}
            <Route
              path="/admin"
              element={<Admin />}
            />

            {/* CART */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            <Route
              path="/success"
              element={<Success />}
            />

            <Route
              path="/cancel"
              element={<Cancel />}
            />
            //logout route
            <Route
  path="/logout"
  element={<Logout />}
/>

          </Routes>

        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;
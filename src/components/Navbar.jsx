import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleSearch = (e) => {
    e.preventDefault();

    if (query.trim()) {
      navigate(`/search?q=${query}&location=${location}`);
    }
  };

  const countries = [
    "All",
    "Rwanda",
    "Kenya",
    "Uganda",
    "Tanzania",
    "Burundi",
    "DR Congo",
    "Nigeria",
    "Ghana",
    "South Africa",
    "Ethiopia",
    "Somalia",
    "Sudan",
    "Egypt",
    "Morocco",
    "Algeria",
    "Tunisia",
    "Libya",
    "USA",
    "Canada",
    "Mexico",
    "Brazil",
    "Argentina",
    "Colombia",
    "Chile",
    "Peru",
    "UK",
    "France",
    "Germany",
    "Italy",
    "Spain",
    "Portugal",
    "Netherlands",
    "Belgium",
    "Sweden",
    "Norway",
    "Denmark",
    "Finland",
    "Russia",
    "China",
    "Japan",
    "South Korea",
    "India",
    "Pakistan",
    "Bangladesh",
    "Indonesia",
    "Philippines",
    "Australia",
    "New Zealand",
    "Turkey",
    "Saudi Arabia",
    "UAE",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white px-6 py-4 flex justify-between items-center z-50 shadow-xl border-b border-orange-500">
      
      {/* LOGO */}
      <Link to="/" className="flex items-center">
        <img
          src="/logo.png"
          alt="ShopShare Logo"
          className="h-14 w-auto object-contain hover:scale-105 transition"
        />
      </Link>

      {/* SEARCH */}
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-white rounded-xl overflow-hidden shadow-md"
      >
        <input
          type="text"
          placeholder="Search products..."
          className="w-72 px-4 py-2 text-gray-700 outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          type="submit"
          className="bg-orange-500 px-5 py-2 text-white hover:bg-orange-600 transition"
        >
          🔍
        </button>
      </form>

      {/* LOCATION */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">Location:</span>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-3 py-2 rounded-lg text-black bg-white outline-none"
        >
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>

      {/* MENU */}
      <div className="flex gap-6 items-center">

        {user?.role === "admin" && (
          <Link
            to="/admin"
            className="hover:text-orange-400 transition"
          >
          </Link>
        )}

        <Link
          to="/"
          className="hover:text-orange-400 transition"
        >
          Home
        </Link>

        <Link
          to="/orders"
          className="hover:text-orange-400 transition"
        >
          My Orders
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg hover:bg-slate-700 transition"
        >
          🛒 Cart
        </Link>

        <Link
          to="/delivery"
          className="hover:text-orange-400 transition"
        >
          Delivery Info
        </Link>

        <Link
          to="/about"
          className="hover:text-orange-400 transition"
        >
          About Us
        </Link>

        {token ? (
          <Link
            to="/logout"
            className="bg-orange-500 px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Logout
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:text-orange-400 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="hover:text-orange-400 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
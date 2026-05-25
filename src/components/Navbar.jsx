import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// If your logo is in the src/assets folder, uncomment the next line:
// import logo from "../assets/logo.png"; 

function Navbar() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All");

  const navigate = useNavigate();

  // CHECK TOKEN
  const token = localStorage.getItem("token");

  // SEARCH
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${query}&location=${location}`);
    }
  };

  const countries = [
    "All", "Rwanda", "Kenya", "Uganda", "Tanzania", "Burundi", "DR Congo", 
    "Nigeria", "Ghana", "South Africa", "Ethiopia", "Somalia", "Sudan", 
    "Egypt", "Morocco", "Algeria", "Tunisia", "Libya", "USA", "Canada", 
    "Mexico", "Brazil", "Argentina", "Colombia", "Chile", "Peru", "UK", 
    "France", "Germany", "Italy", "Spain", "Portugal", "Netherlands", 
    "Belgium", "Sweden", "Norway", "Denmark", "Finland", "Russia", 
    "China", "Japan", "South Korea", "India", "Pakistan", "Bangladesh", 
    "Indonesia", "Philippines", "Australia", "New Zealand", "Turkey", 
    "Saudi Arabia", "UAE"
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white px-6 py-4 flex justify-between items-center z-50 shadow-lg">
      
     <Link to="/" className="flex items-center">
  <img 
    src="/logo.png" 
    alt="ShopShare Logo" 
    className="h-16 w-auto object-contain" 
  />
</Link>

      {/* SEARCH */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Search products..."
          className="px-3 py-2 text-black rounded-lg outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-white text-blue-600 px-4 rounded-lg font-semibold hover:bg-gray-200">
          Search
        </button>
      </form>

      {/* LOCATION */}
      <div className="flex items-center gap-2">
        <span className="text-sm">Location:</span>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-2 py-2 text-black rounded-lg"
        >
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* MENU */}
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>
        <Link to="/cart" className="flex items-center gap-1 hover:text-gray-200">
          🛒 Cart
        </Link>
        {token ? (
          <Link to="/logout" className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600">
            Logout
          </Link>
        ) : (
          <>
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
            <Link to="/register" className="hover:text-gray-200">
              Register
            </Link>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;
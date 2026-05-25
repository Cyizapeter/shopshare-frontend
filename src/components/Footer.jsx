import { Link } from "react-router-dom";

function Footer() {
  return (
   <footer className="bg-gray-900 text-white">

      <div className="max-w-2xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-blue-400">
            ShopShare
          </h1>
          <p className="text-gray-400 mt-3">
            Your trusted e-commerce platform for quality products at the best prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>

          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
            <li><Link to="/login" className="hover:text-white">Login</Link></li>
            <li><Link to="/register" className="hover:text-white">Register</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Contact Us</h2>

          <p className="text-gray-400">Email: support@shopshare.com</p>
          <p className="text-gray-400">Phone: +250 7xx xxx xxx</p>
          <p className="text-gray-400">Location: Kigali, Rwanda</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500">
        © {new Date().getFullYear()} ShopShare. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
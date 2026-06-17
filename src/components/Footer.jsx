import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaPaypal,
  FaWhatsapp,
  FaLocationDot,
  FaPhone,
  FaEnvelope
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-10">

      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* BRAND */}
          <div>
            <h1 className="text-3xl font-bold text-blue-500">
              ShopShare
            </h1>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Shop smarter with ShopShare. Quality products,
              secure payments, fast delivery and trusted service.
            </p>

            <div className="flex gap-3 mt-6">

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-pink-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-black transition"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h2 className="text-white font-semibold text-xl mb-4">
              Quick Links
            </h2>

            <ul className="space-y-3">

              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/delivery" className="hover:text-white">
                  Delivery info
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white">
                  my Orders
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-white">
                  Cart
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-white">
                  Login
                </Link>
              </li>

            </ul>

          </div>

          {/* CUSTOMER SERVICE */}
          <div>

            <h2 className="text-white font-semibold text-xl mb-4">
              Customer Service
            </h2>

            <ul className="space-y-3">

              <li>Help Center</li>
              <li>Shipping Info</li>
              <li>Returns & Refunds</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>

            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h2 className="text-white font-semibold text-xl mb-4">
              Contact Us
            </h2>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" />
                <span>shopshare@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-green-500" />
                <span>+250 798 540 648</span>
              </div>

              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-green-500" />
                <span>WhatsApp Support</span>
              </div>

              <div className="flex items-center gap-3">
                <FaLocationDot className="text-red-500" />
                <span>Kigali, Rwanda</span>
              </div>

            </div>

          </div>

          {/* NEWSLETTER */}
          <div>

            <h2 className="text-white font-semibold text-xl mb-4">
              Newsletter
            </h2>

            <p className="text-gray-400 mb-4">
              Subscribe for offers, discounts and updates.
            </p>

            <div className="flex">

              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-2 rounded-l-lg text-black outline-none"
              />

              <button className="bg-blue-600 px-4 rounded-r-lg hover:bg-blue-700">
                Join
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* GOOGLE MAP */}
      <div className="max-w-7xl mx-auto px-6 pb-8">

        <h2 className="text-white text-xl font-semibold mb-4">
          Find Us
        </h2>

        <iframe
          title="ShopShare Location"
          src="https://www.google.com/maps?q=Kicukiro+Centre,+Kigali,+Rwanda&output=embed"
          width="100%"
          height="250"
          style={{ border: 0 }}
          loading="lazy"
          className="rounded-2xl shadow-lg"
        ></iframe>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 py-6">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <div className="flex gap-4 text-4xl">

            <FaCcVisa />
            <FaCcMastercard />
            <FaPaypal />

          </div>

          <p className="text-gray-500 text-center">
            © {new Date().getFullYear()} ShopShare.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
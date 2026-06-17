import React from "react";

function Delivery() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800">
          Delivery Information 🚚
        </h1>
        <p className="text-gray-500 mt-3">
          Fast, secure and reliable delivery in Rwanda and worldwide
        </p>
      </div>

      {/* DELIVERY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {/* RWANDA DELIVERY */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-3">
            🇷🇼 Rwanda Delivery
          </h2>

          <ul className="text-gray-600 space-y-2">
            <li>📍 Available in all districts</li>
            <li>⏱️ Kigali: 1 - 24 hours</li>
            <li>⏱️ Upcountry: 1 - 3 days</li>
            <li>💰 Fee: 1,000 RWF - 3,000 RWF</li>
            <li>🚴 Delivered by trusted couriers</li>
          </ul>
        </div>

        {/* INTERNATIONAL DELIVERY */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h2 className="text-2xl font-bold text-green-600 mb-3">
            🌍 International Delivery
          </h2>

          <ul className="text-gray-600 space-y-2">
            <li>📦 Available worldwide</li>
            <li>⏱️ Delivery: 5 - 14 days</li>
            <li>✈️ Air shipping available</li>
            <li>💰 Fee depends on country & weight</li>
            <li>🛃 Customs fees may apply</li>
          </ul>
        </div>

        {/* ORDER PROCESS */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h2 className="text-2xl font-bold text-purple-600 mb-3">
            🛒 Order Process
          </h2>

          <ul className="text-gray-600 space-y-2">
            <li>1. Place your order online</li>
            <li>2. Confirm payment</li>
            <li>3. We prepare your package</li>
            <li>4. Delivery starts immediately</li>
            <li>5. Receive your item safely</li>
          </ul>
        </div>

      </div>

      {/* IMPORTANT NOTE */}
      <div className="max-w-4xl mx-auto mt-10 bg-yellow-100 border-l-4 border-yellow-500 p-6 rounded-lg">
        <h3 className="text-lg font-bold text-yellow-700">
          ⚠️ Important Notice
        </h3>
        <p className="text-gray-700 mt-2">
          International customers may pay customs charges depending on their country.
          Delivery times may vary due to location, weather, or customs clearance.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="text-center mt-12">
        <h2 className="text-2xl font-bold text-gray-800">
          Need Help?
        </h2>
        <p className="text-gray-500 mt-2">
          Contact our support team for delivery assistance
        </p>

        <div className="mt-4">
          <p className="text-blue-600 font-semibold">
            📞 +250 798540648
          </p>
          <p className="text-green-600 font-semibold">
            📧 support@shopshare.com
          </p>
        </div>
      </div>

    </div>
  );
}

export default Delivery;
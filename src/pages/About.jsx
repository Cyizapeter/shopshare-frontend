import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 pt-10">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24 px-6 text-center">

        <h1 className="text-4xl md:text-6xl font-extrabold">
          About Shoshare Store 🛒
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto opacity-90">
          Your trusted online shopping platform for quality products at affordable prices.
        </p>

      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* LEFT TEXT */}
        <div className="space-y-5">

          <h2 className="text-3xl font-bold text-gray-800">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Shoshare is a modern e-commerce platform designed to connect customers with high-quality products in a simple and fast way.
            We focus on electronics, fashion, accessories, and daily essentials.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our mission is to make online shopping easy, secure, and accessible for everyone, anytime and anywhere.
          </p>

        </div>

        {/* RIGHT BOX */}
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">

          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            Why Choose Us?
          </h3>

          <ul className="space-y-4 text-gray-700">

            <li>✔️ Fast and secure checkout (Stripe)</li>
            <li>✔️ Trusted quality products</li>
            <li>✔️ Real-time order tracking</li>
            <li>✔️ Admin dashboard management</li>
            <li>✔️ Email notifications for orders</li>

          </ul>

        </div>

      </div>

      {/* MISSION */}
      <div className="bg-white py-20">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Our Mission 🎯
          </h2>

          <p className="text-gray-600 leading-relaxed">
            We aim to build a reliable digital marketplace where buyers and sellers can connect easily,
            with transparent pricing, fast delivery, and excellent customer support.
          </p>

        </div>

      </div>

      {/* CTA */}
      <div className="bg-gray-900 text-white text-center py-16">

        <h2 className="text-3xl font-bold">
          Start Shopping Today 🚀
        </h2>

        <p className="mt-3 text-gray-300">
          Explore thousands of products on Shoshare Store
        </p>

        <a
          href="/"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition"
        >
          Go to Shop
        </a>

      </div>

    </div>
  );
}

export default About;
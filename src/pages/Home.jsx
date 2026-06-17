import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

function Home() {

  const [products, setProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // LOCATION FILTER
  const [searchParams] = useSearchParams();
  const location = searchParams.get("location") || "All";

  // FETCH PRODUCTS
  useEffect(() => {

    axios.get("http://localhost:5000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));

  }, []);

  // AUTO SLIDE
  useEffect(() => {

    if (products.length === 0) return;

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>
        prev === products.length - 1 ? 0 : prev + 1
      );

    }, 5000);

    return () => clearInterval(interval);

  }, [products]);

  // ADD TO CART
  const addToCart = async (product_id) => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/cart",
        {
          product_id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data.message || "Added To Cart");

    } catch (error) {

      console.log(error.response?.data || error.message);

      alert("Failed to add to cart");
    }
  };

  // FILTER PRODUCTS
  const filteredProducts =
    location === "All"
      ? products
      : products.filter(
          (p) => p.location === location
        );

  return (

    <div className="min-h-screen bg-gray-100 pt-20">

      {/* HERO SLIDER */}
      {products.length > 0 && (

        <div className="relative w-full h-[85vh] overflow-hidden">

          {/* BACKGROUND IMAGE */}
          <img
            src={products[currentSlide]?.image}
            alt={products[currentSlide]?.name}
            className="w-full h-full object-cover duration-1000 scale-105"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* CONTENT */}
          <div className="absolute inset-0 flex items-center">

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center w-full">

              {/* LEFT TEXT */}
              <div>

                <p className="text-blue-400 uppercase tracking-[5px] font-bold mb-4">
                  Trending Product
                </p>

                <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
                  {products[currentSlide]?.name}
                </h1>

                <p className="text-gray-200 text-lg mt-6 max-w-xl leading-relaxed">
                  Discover premium quality products with
                  modern design, affordable prices and
                  secure online shopping experience.
                </p>

                <div className="flex items-center gap-6 mt-6 flex-wrap">

                  <p className="text-yellow-400 text-4xl font-bold">
                    ${products[currentSlide]?.price}
                  </p>

                  <p className="text-white text-lg">
                    📍 {products[currentSlide]?.location}
                  </p>

                </div>

              {/* BUTTONS */}
<div className="flex gap-8 mt-8 flex-wrap">

  <button
    onClick={() =>
      addToCart(
        products[currentSlide]?.id
      )
    }
    className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-2xl transition duration-300"
  >
    Add To Cart 🛒
  </button>

  <button
    onClick={() => {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth"
        });
    }}
    className="bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white px-8 py-4 rounded-2xl text-lg transition duration-300"
  >
    Explore More
  </button>

</div>

              </div>

              {/* RIGHT PRODUCT CARD */}
              <div className="hidden lg:flex justify-center">

                <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-3xl shadow-2xl w-[380px]">

                  <img
                    src={products[currentSlide]?.image}
                    alt=""
                    className="w-full h-[320px] object-cover rounded-2xl"
                  />

                  <div className="mt-5">

                    <h2 className="text-3xl font-bold text-white">
                      {products[currentSlide]?.name}
                    </h2>

                    <p className="text-gray-300 mt-3">
                      High quality ecommerce product
                      designed for modern shopping.
                    </p>

                    <div className="flex justify-between items-center mt-6">

                      <p className="text-yellow-400 text-3xl font-bold">
                        ${products[currentSlide]?.price}
                      </p>

                      <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm">
                        In Stock
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* SLIDER DOTS */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">

            {products.map((_, index) => (

              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition ${
                  currentSlide === index
                  ? "bg-orange-500 scale-125"
                    : "bg-white/50"
                }`}
              ></button>

            ))}

          </div>

        </div>

      )}

      {/* TITLE SECTION */}
      <div className="text-center py-16 px-4 bg-white shadow-sm">

        <h1 className="text-5xl font-extrabold text-gray-900">
          ShopShare Products
        </h1>

        <p className="text-gray-600 text-lg mt-5 max-w-2xl mx-auto">
          Explore modern electronics, fashion,
          accessories and premium products for
          your everyday lifestyle.
        </p>

        <p className="mt-4 text-orange-00 font-semibold text-lg">
          Showing: {location}
        </p>

      </div>

      {/* PRODUCTS GRID */}
      <div
  id="products"
  className="max-w-7xl mx-auto px-6 py-14"
>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-2 flex flex-col"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden h-64">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />

                <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-1 rounded-full text-sm shadow-lg">
                  New
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col grow">

                <h2 className="text-2xl font-bold text-gray-800">
                  {product.name}
                </h2>

                <p className="text-gray-500 mt-3 leading-relaxed">
                  Premium quality ecommerce product
                  with modern style and trusted quality.
                </p>

                <div className="flex items-center justify-between mt-5">

                  <p className="text-blue-600 font-semibold">
                    📍 {product.location}
                  </p>

                  <p className="text-3xl font-extrabold text-gray-900">
                    ${product.price}
                  </p>

                </div>

                <button
                  onClick={() => addToCart(product.id)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-2xl transition duration-300"
                >
                  Add To Cart 🛒
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Home;
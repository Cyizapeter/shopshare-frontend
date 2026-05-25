import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

function Home() {

  const [products, setProducts] = useState([]);

  // 🌍 GET LOCATION FROM NAVBAR (URL)
  const [searchParams] = useSearchParams();
  const location = searchParams.get("location") || "All";

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

 const addToCart = async (product_id) => {

  try {

    const token = localStorage.getItem("token");

    // CHECK LOGIN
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

    console.log(
      error.response?.data || error.message
    );

    alert("Failed to add to cart");
  }
};

  // 🌍 FILTER PRODUCTS BY LOCATION
  const filteredProducts =
    location === "All"
      ? products
      : products.filter((p) => p.location === location);

  return (

    <div className="min-h-screen bg-gray-100 pt-20">

      {/* HERO SECTION */}
      <div className="text-center py-12 px-4 bg-white shadow">

        <h1 className="text-5xl font-extrabold text-black-700">
          ShopShare Products
        </h1>

        <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
          Discover modern products including laptops, shoes, smartphones,
          and high-quality items for your everyday needs.
        </p>

        {/* 🌍 SHOW ACTIVE LOCATION */}
        <p className="mt-3 text-blue-600 font-semibold">
          Showing: {location}
        </p>

      </div>

      {/* PRODUCTS SECTION */}
      <div className="px-6 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition"
            >

              <div className="h-56 overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="p-4 flex flex-col grow">

                <h2 className="text-2xl font-bold">
                  {product.name}
                </h2>

                <p className="text-gray-500 mt-2">
                  Premium quality product for ecommerce.
                </p>

                {/* 🌍 LOCATION DISPLAY */}
                <p className="text-sm text-blue-600 mt-2">
                  📍 {product.location}
                </p>

                <p className="text-2xl font-bold text-blue-600 mt-4">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product.id)}
                  className="bg-blue-600 text-white py-3 rounded-lg mt-4 hover:bg-blue-700"
                >
                  Add To Cart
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
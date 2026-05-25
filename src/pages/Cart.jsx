import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const fetchCart = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/cart",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setCart(res.data);

      } catch (err) {

        console.log(err.response?.data || err.message);
      }
    };

    fetchCart();

  }, []);

  /* =========================
     CHECKOUT
  ========================= */

  const checkout = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/create-checkout-session",
        {
          products: cart
        }
      );

      window.location.href = res.data.url;

    } catch (err) {

      console.log(err.response?.data || err.message);

      alert("Payment failed");
    }
  }; 
  const addToCart = async (product_id) => {

  try {

    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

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

    alert(res.data.message);

  } catch (err) {

    console.log(
      err.response?.data || err.message
    );

    alert("Add to cart failed");
  }
};

  return (
  <div className="min-h-screen bg-gray-100 p-6">

    <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
      🛒 My Shopping Cart
    </h1>

    <div className="max-w-5xl mx-auto space-y-6">

      {cart.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          Your cart is empty 😢
        </div>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-2xl p-5 flex items-center gap-5 hover:shadow-xl transition"
          >

            {/* Image placeholder (if you have image in backend) */}
            <div className="w-24 h-24 bg-gray-200 rounded-xl flex items-center justify-center">
              🛍️
            </div>

            {/* Product Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800">
                {item.name}
              </h2>

              <p className="text-gray-600">
                Price:
                <span className="font-semibold text-green-600">
                  ${item.price}
                </span>
              </p>

              <p className="text-gray-600">
                Quantity:
                <span className="font-semibold">
                  {item.quantity}
                </span>
              </p>

              <p className="text-blue-600 font-bold mt-1">
                Total: ${item.price * item.quantity}
              </p>
            </div>

          </div>
        ))
      )}

      {/* Checkout Section */}
      {cart.length > 0 && (
        <div className="bg-white shadow-lg rounded-2xl p-6 flex justify-between items-center mt-10">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Ready to checkout?
            </h2>

            <p className="text-gray-500">
              Secure payment with Stripe 💳
            </p>
          </div>

          <button
            onClick={checkout}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Pay Now 💳
          </button>

        </div>
      )}

    </div>
  </div>
);
}

export default Cart;
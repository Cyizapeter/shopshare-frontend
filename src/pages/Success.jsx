import { useEffect, useRef, useState } from "react";
import axios from "axios";

function Success() {

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const hasSaved = useRef(false);

  useEffect(() => {

    if (hasSaved.current) return;

    hasSaved.current = true;

    const saveOrder = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.post(
          "http://localhost:5000/orders",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        console.log("Order saved:", res.data);

        setMessage(
          res.data.message ||
          "Your order has been placed successfully."
        );

      } catch (err) {

        console.log(
          err.response?.data || err.message
        );

        setMessage(
          err.response?.data?.message ||
          "Failed to save order."
        );

      } finally {

        setLoading(false);
      }
    };

    saveOrder();

  }, []);

  return (

    <div className="text-center mt-20">

      {loading ? (

        <h2 className="text-xl text-gray-600">
          Processing your order...
        </h2>

      ) : (

        <>
          <h1 className="text-6xl font-bold text-green-600">
            Payment Successful ✅
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            {message}
          </p>
        </>

      )}

    </div>

  );
}

export default Success;
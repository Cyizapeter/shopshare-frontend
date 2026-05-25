import { useEffect } from "react";
import axios from "axios";

function Success() {

  useEffect(() => {

    const saveOrder = async () => {

      try {

        const token = localStorage.getItem("token");

        await axios.post(
          "http://localhost:5000/save-order",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        console.log("Order saved successfully");

      } catch (err) {

        console.log(
          err.response?.data || err.message
        );
      }
    };

    saveOrder();

  }, []);

  return (

    <div className="text-center mt-20">

      <h1 className="text-4xl font-bold text-green-600">
        Payment Successful ✅
      </h1>

      <p className="mt-4 text-gray-600 text-lg">
        Your order has been placed successfully.
      </p>

    </div>
  );
}

export default Success;
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import InvoiceButton from "../components/InvoiceButton";
import Logo from "../assets/logo.png";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);

        const res = await axios.get("http://localhost:5000/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data || []);
      } catch (err) {
        console.log(err.response?.data || err.message);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, navigate]);

  return (
    <div className="min-h-screen p-6 bg-gray-100">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <img src={Logo} alt="Logo" className="w-16 h-16 object-contain" />
        <h1 className="text-3xl font-bold">My Orders 🧾</h1>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : (
        orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((o) => (
            <div
              key={o.order_id}
              id={`invoice-${o.order_id}`}   // 🔥 IMPORTANT FOR PDF
              className="bg-white p-4 mb-3 shadow rounded"
            >
              <p><b>Order ID:</b> {o.order_id}</p>
              <p><b>Product:</b> {o.name}</p>
              <p><b>Quantity:</b> {o.quantity}</p>
              <p><b>Price:</b> ${o.price}</p>
              <p><b>Status:</b> {o.status}</p>
              <p><b>User ID:</b> {o.user_id}</p>

              {/* INVOICE BUTTON */}
              <div className="mt-3">
                <InvoiceButton orderId={o.order_id} />
              </div>
            </div>
          ))
        )
      )}
    </div>
  );
}

export default Orders;
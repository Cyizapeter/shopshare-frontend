import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Link, Navigate } from "react-router-dom";

const socket = io("http://localhost:5000");

function AdminDashboard() {

  // ================= STATES =================
  const [stats, setStats] = useState({
    total_orders: 0,
    total_revenue: 0
  });

  const [overview, setOverview] = useState({
    total_products: 0,
    total_users: 0,
    pending_orders: 0
  });

  const [serverStatus, setServerStatus] = useState("Offline");
  const [notification, setNotification] = useState("");
  const [recentOrders, setRecentOrders] = useState([]);

  // ================= AUTH =================
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) return <Navigate to="/login" />;

  // ================= EFFECT =================
  useEffect(() => {

    // -------- STATS --------
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/stats", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setStats(res.data);

      } catch (err) {
        console.log(err.response?.data || err.message);
      }
    };

    // -------- OVERVIEW --

    const fetchOverview = async () => {
  try {
    const res = await axios.get("http://localhost:5000/admin/overview", {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("OVERVIEW RAW:", res.data); // 👈 DEBUG

    const data = Array.isArray(res.data) ? res.data[0] : res.data;

    setOverview({
      total_products: data.total_products || 0,
      total_users: data.total_users || 0,
      pending_orders: data.pending_orders || 0
    });

  } catch (err) {
    console.log(err.response?.data || err.message);
  }
};

    // -------- ORDERS --------
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/orders", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setRecentOrders(res.data);

      } catch (err) {
        console.log(err.response?.data || err.message);
      }
    };

    // -------- SERVER STATUS --------
    const checkServerStatus = async () => {
      try {
        await axios.get("http://localhost:5000/products");
        setServerStatus("Online");
      } catch (err) {
        setServerStatus("Offline");
      }
    };

    // RUN ALL
    fetchStats();
    fetchOverview();
    fetchOrders();
    checkServerStatus();

    // -------- SOCKET --------
    socket.on("new-order", (data) => {
      setNotification(data.message || "New order received");

      setRecentOrders((prev) => [data, ...prev]);

      setTimeout(() => setNotification(""), 5000);
    });

    return () => socket.off("new-order");

  }, [token]);

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-500">Welcome {user?.name}</p>
        </div>

        <div className="flex gap-4">
          <Link className="bg-blue-600 text-white px-4 py-2 rounded-xl" to="/admin/products">
            Products
          </Link>

          <Link className="bg-green-600 text-white px-4 py-2 rounded-xl" to="/orders">
            Orders
          </Link>
        </div>
      </div>

      {/* NOTIFICATION */}
      {notification && (
        <div className="bg-green-500 text-white p-3 rounded-xl mb-4">
          🔔 {notification}
        </div>
      )}

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <Card title="Orders" value={stats.total_orders} icon="📦" color="blue" />
        <Card title="Revenue" value={`$${stats.total_revenue}`} icon="💰" color="green" />
        <Card title="Products" value={overview.total_products} icon="📦" color="purple" />
        <Card title="Users" value={overview.total_users} icon="👥" color="orange" />

      </div>

      {/* SERVER STATUS */}
      <div className="bg-white p-6 rounded-2xl mt-6 flex justify-between items-center">
        <div>
          <p className="text-gray-500">System Status</p>
          <h2 className={`text-2xl font-bold ${serverStatus === "Online" ? "text-green-500" : "text-red-500"}`}>
            {serverStatus}
          </h2>
        </div>
        <div className="text-5xl">
          {serverStatus === "Online" ? "🟢" : "🔴"}
        </div>
      </div>  


      {/* QUICK ACTIONS */}
<div className="mt-8">

  <h2 className="text-2xl font-bold text-gray-800 mb-4">
    ⚡ Quick Actions
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

    {/* PRODUCTS */}
    <Link
      to="/admin/products"
      className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
    >
      <div className="text-4xl mb-2">📦</div>
      <h3 className="font-bold text-lg">Products</h3>
      <p className="text-gray-500 text-sm">
        manage products 
      </p>
    </Link>

    {/* ORDERS */}
    <Link
      to="/orders"
      className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
    >
      <div className="text-4xl mb-2">🧾</div>
      <h3 className="font-bold text-lg">Orders</h3>
      <p className="text-gray-500 text-sm">
        View all customer orders
      </p>
    </Link>

    {/* USERS */}
    <Link
      to="/admin/users"
      className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
    >
      <div className="text-4xl mb-2">👥</div>
      <h3 className="font-bold text-lg">Users</h3>
      <p className="text-gray-500 text-sm">
        Manage system users
      </p>
    </Link>

    {/* REPORTS */}
    <Link
      to="/admin/reports"
      className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
    >
      <div className="text-4xl mb-2">📊</div>
      <h3 className="font-bold text-lg">Reports</h3>
      <p className="text-gray-500 text-sm">
        Analytics & insights
      </p>
    </Link>

  </div>
</div>

      {/* RECENT ORDERS */}
      <div className="bg-white p-6 rounded-2xl mt-6">
        <h2 className="text-xl font-bold mb-4">Live Orders</h2>

        {recentOrders.length === 0 ? (
          <p className="text-gray-400">No orders yet</p>
        ) : (
          recentOrders.map((o, i) => (
            <div key={i} className="flex justify-between border-b py-2">
              <div>
                <p>Order: {o.order_id}</p>
                <p className="text-gray-400 text-sm">User: {o.user_id}</p>
              </div>
              <span className="text-green-500">NEW</span>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

// ================= SMALL CARD COMPONENT =================
function Card({ title, value, icon, color }) {
  const colors = {
    blue: "text-blue-600",
    green: "text-green-600",
    purple: "text-purple-600",
    orange: "text-orange-600"
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-3xl font-bold ${colors[color]}`}>{value}</h2>
      <div className="text-3xl mt-2">{icon}</div>
    </div>
  );
}

export default AdminDashboard;
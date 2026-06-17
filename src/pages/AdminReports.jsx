import { useEffect, useState } from "react";
import axios from "axios";

function AdminReports() {

  const [report, setReport] = useState({
    total_orders: 0,
    total_revenue: 0,
    total_users: 0,
    total_products: 0
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/admin/report",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReport(res.data);

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        📊 Reports & Analytics
      </h1>

      <div className="grid md:grid-cols-4 gap-4">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3>Total Orders</h3>
          <p className="text-3xl font-bold text-blue-600">
            {report.total_orders}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3>Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ${report.total_revenue}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3>Total Users</h3>
          <p className="text-3xl font-bold text-orange-600">
            {report.total_users}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3>Total Products</h3>
          <p className="text-3xl font-bold text-purple-600">
            {report.total_products}
          </p>
        </div>

      </div>

    </div>
  );
}

export default AdminReports;
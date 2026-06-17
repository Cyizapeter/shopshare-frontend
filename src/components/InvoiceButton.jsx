import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import axios from "axios";
import Logo from "../assets/logo.png";

function InvoiceButton({ orderId }) {
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);

const fetchOrder = async () => {
  setLoading(true);

  try {
    const res = await axios.get(
      `http://localhost:5000/orders/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    setOrderData(res.data);
  } catch (err) {
    console.log("Error fetching order:", err.response?.data || err.message);
  } finally {
    setLoading(false);
  }
};
  const downloadInvoice = async () => {
    // STEP 1: LOAD DATA IF NOT LOADED
    if (!orderData) {
      await fetchOrder();
      return;
    }

    // STEP 2: CREATE PDF
    const pdf = new jsPDF();

    pdf.addImage(Logo, "PNG", 15, 10, 25, 25);

    pdf.setFontSize(20);
    pdf.text("INVOICE", 80, 25);

    pdf.setFontSize(12);
    pdf.text(`Order ID: ${orderId}`, 15, 50);
    pdf.text(`Customer: ${orderData.name}`, 15, 60);
    pdf.text(`Email: ${orderData.email}`, 15, 70);

    let y = 95;
    let total = 0;

    orderData.items.forEach((item) => {
      const sum = item.price * item.quantity;
      total += sum;

      pdf.text(item.name, 15, y);
      pdf.text(String(item.quantity), 100, y);
      pdf.text(String(item.price), 130, y);
      pdf.text(String(sum), 160, y);

      y += 10;
    });

    pdf.text(`TOTAL: ${total}`, 130, y + 10);

    pdf.save(`invoice-${orderId}.pdf`);
  };

  return (
    <button
      onClick={downloadInvoice}
      disabled={loading}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      {loading ? "Loading invoice..." : "Download Invoice"}
    </button>
  );
}

export default InvoiceButton;
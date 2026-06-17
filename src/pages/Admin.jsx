import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {

  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: ""
  });

  // STORE EDIT PRODUCT ID
  const [editingId, setEditingId] = useState(null);

  // =========================
  // GET PRODUCTS
  // =========================
  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/products"
      );

      setProducts(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // =========================
  // ADD OR UPDATE PRODUCT
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      // UPDATE PRODUCT
      if (editingId) {

        await axios.put(
          `http://localhost:5000/products/${editingId}`,
          form,
          {
            headers: {
              authorization: token
            }
          }
        );

        alert("Product Updated ✅");

      } else {

        // ADD PRODUCT
        await axios.post(
          "http://localhost:5000/products",
          form,
          {
            headers: {
              authorization: token
            }
          }
        );

        alert("Product Added ✅");
      }

      // RESET FORM
      setForm({
        name: "",
        price: "",
        image: ""
      });

      setEditingId(null);

      fetchProducts();

    } catch (err) {

      console.log(err);
    }
  };

  // =========================
  // DELETE PRODUCT
  // =========================
  const deleteProduct = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/products/${id}`
      );

      alert("Product Deleted ❌");

      fetchProducts();

    } catch (err) {

      console.log(err);
    }
  };

  // =========================
  // EDIT PRODUCT
  // =========================
  const editProduct = (product) => {

    setForm({
      name: product.name,
      price: product.price,
      image: product.image
    });

    setEditingId(product.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-extrabold text-gray-800">
            Product Management
          </h1>

          <p className="text-gray-500 mt-2">
            Add, update and delete products
          </p>

        </div>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-3xl p-6 mb-10"
      >

        <h2 className="text-2xl font-bold mb-6 text-gray-800">

          {editingId
            ? "✏️ Update Product"
            : "➕ Add Product"}

        </h2>

        {/* NAME */}
        <input
          type="text"
          placeholder="Product Name"
          value={form.name}
          className="border border-gray-300 p-3 w-full mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />

        {/* PRICE */}
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          className="border border-gray-300 p-3 w-full mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) =>
            setForm({
              ...form,
              price: e.target.value
            })
          }
        />

        {/* IMAGE */}
        <input
          type="text"
          placeholder="Image URL"
          value={form.image}
          className="border border-gray-300 p-3 w-full mb-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) =>
            setForm({
              ...form,
              image: e.target.value
            })
          }
        />

        {/* BUTTON */}
        <button
          className={`px-6 py-3 rounded-xl text-white font-bold transition ${
            editingId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >

          {editingId
            ? "Update Product"
            : "Add Product"}

        </button>

      </form>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map(product => (

          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >

            {/* IMAGE */}
            <img
              src={product.image}
              alt={product.name}
              className="h-56 w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-5">

              <h2 className="text-2xl font-bold text-gray-800">
                {product.name}
              </h2>

              <p className="text-green-600 text-xl font-bold mt-2">
                ${product.price}
              </p>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-5">

                {/* EDIT */}
                <button
                  onClick={() => editProduct(product)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl transition w-full"
                >
                  ✏️ Edit
                </button>

                {/* DELETE */}
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition w-full"
                >
                  🗑 Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Admin;
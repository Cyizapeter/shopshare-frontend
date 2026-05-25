import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {

  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: ""
  });

  // GET PRODUCTS
  const fetchProducts = async () => {

    const res = await axios.get(
      "http://localhost:5000/products"
    );

    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ADD PRODUCT
  const addProduct = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/products",
      form,
      {
        headers: {
          authorization: token
        }
      }
    );

    alert("Product Added");

    fetchProducts();
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {

    await axios.delete(
      `http://localhost:5000/products/${id}`
    );

    fetchProducts();
  };

  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* ADD PRODUCT FORM */}
      <form
        onSubmit={addProduct}
        className="bg-white shadow-lg p-6 rounded-xl mb-8"
      >

        <h2 className="text-2xl mb-4">
          Add Product
        </h2>

        <input
          type="text"
          placeholder="Product Name"
          className="border p-2 w-full mb-4"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full mb-4"
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          className="border p-2 w-full mb-4"
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />

        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Add Product
        </button>

      </form>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.map(product => (

          <div
            key={product.id}
            className="border rounded-xl p-4 shadow-lg"
          >

            <img
              src={product.image}
              alt=""
              className="h-48 w-full object-cover rounded"
            />

            <h2 className="text-2xl font-bold mt-2">
              {product.name}
            </h2>

            <p>${product.price}</p>

            <button
              onClick={() => deleteProduct(product.id)}
              className="bg-red-600 text-white px-4 py-2 rounded mt-4"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Admin;
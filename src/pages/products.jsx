import { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  const searchProducts = async (q) => {

    const res = await axios.get(
      `http://localhost:5000/api/products/search?q=${q}`
    );

    setProducts(res.data);
  };

  useEffect(() => {
    searchProducts("");
  }, []);

  const addToCart = async (productId) => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/cart",
        {
          product_id: productId,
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

      console.log(err.response?.data || err.message);

      alert("Failed to add cart");
    }
  };

  return (
    <div>

      <input
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={() => searchProducts(query)}>
        Search
      </button>

      {products.map((p) => (

        <div key={p.id}>

          <h3>{p.name}</h3>

          <button onClick={() => addToCart(p.id)}>
            Add To Cart
          </button>

        </div>
      ))}

    </div>
  );
}
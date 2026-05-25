import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

function Search() {
  const [products, setProducts] = useState([]);

  const useQuery = () => {
    return new URLSearchParams(useLocation().search);
  };

  const query = useQuery().get("q");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/search?q=${query}`
        );
        setProducts(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (query) fetchProducts();
  }, [query]);

  return (
    <div className="pt-24 p-6">
      <h2 className="text-2xl font-bold mb-4">
        Results for: {query}
      </h2>

      <div className="grid grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded">
            <h3 className="font-bold">{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
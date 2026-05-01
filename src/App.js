import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  const handleAdd = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };
  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };


  return (
    
    <div>
    <h1>Product Dashboard</h1>
    <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
{filteredProducts.length === 0 && <p>No products found</p>}
<AddProduct onAdd={handleAdd} />
    
    <ProductList products={filteredProducts} onDelete={handleDelete} />
  </div>
  );
}

export default App;
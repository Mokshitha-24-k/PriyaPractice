import { useState } from "react";

function AddProduct({ onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = () => {
    if (!name || !category) return;

    const newProduct = {
      id: Date.now(),
      name,
      category,
    };

    onAdd(newProduct);

    setName("");
    setCategory("");
  };

  return (
    <div>
      <input
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddProduct;
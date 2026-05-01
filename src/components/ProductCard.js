function ProductCard({ product, onDelete }) {
    return (
      <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <button onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    );
  }
  
  export default ProductCard;
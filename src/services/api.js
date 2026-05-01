const mockProducts = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Shirt", category: "Clothing" },
    { id: 3, name: "Phone", category: "Electronics" },
  ];
  
  // simulate API delay
  export const getProducts = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(mockProducts);
        // try this later to test error:
        // reject("Failed to fetch");
      }, 800);
    });
  };
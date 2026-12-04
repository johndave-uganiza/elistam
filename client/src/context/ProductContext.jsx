import { createContext, useState } from "react";
import { getProducts as fetchProducts } from "../api/productService";

const ProductContext = createContext(null);

function ProductProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);

  const getProducts = async () => {
    setIsLoading(true);

    try {
      return await fetchProducts();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProductContext.Provider value={{ getProducts, isLoading }}>
      {children}
    </ProductContext.Provider>
  );
}

export { ProductContext, ProductProvider };

import { useContext } from "react";
import { ProductsContext } from "../contexts/ProductsProvider";

const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw Error("No value provided for products");
  }

  return context;
};

export default useProducts;

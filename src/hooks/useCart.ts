import { useContext } from "react";
import { CartContext } from "../contexts/CartProvider";

const useCart = () => {
  const ctx = useContext(CartContext);

  if (!ctx) throw Error("No value provided for cart provider");

  return ctx;
};

export default useCart;

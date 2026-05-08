import type { CartItem } from "../contexts/CartProvider";

const getCartCount = (cart: CartItem[]) => {
  return cart.reduce((prev, item) => {
    return prev + item.quantity;
  }, 0);
};

export default getCartCount;

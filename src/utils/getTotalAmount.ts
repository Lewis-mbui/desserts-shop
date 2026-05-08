import type { CartItem } from "../contexts/CartProvider";

const getTotalAmount = (cart: CartItem[]) => {
  return (
    cart.reduce((prev, item) => {
      return prev + item.quantity * (item.price * 100);
    }, 0) / 100
  );
};

export default getTotalAmount;

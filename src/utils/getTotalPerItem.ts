const getTotalPerItem = (price: number, quantity: number) =>
  (quantity * price).toFixed(2);

export default getTotalPerItem;

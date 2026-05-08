import useProducts from "../hooks/useProducts";

const getProduct = (productId: string) => {
  const { products } = useProducts();

  return products.find((p) => p.id === productId);
};

export default getProduct;

import useProducts from "../hooks/useProducts"
import ProductCard from "./ProductCard";

const ProductsList = () => {
  const { products } = useProducts();

  return (
    <ul role="list" className="products-list">
      {products.map((p) => <ProductCard key={p.id} id={p.id} image={p.image} category={p.category} name={p.name} price={p.price} />)}
    </ul>
  )
}

export default ProductsList
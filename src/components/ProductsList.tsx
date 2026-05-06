import useProducts from "../hooks/useProducts"

const ProductsList = () => {
  const { products } = useProducts();

  return (
    <ul>
      {products.map((p, i) => <li key={i}>{p.name}</li>)}
    </ul>
  )
}

export default ProductsList
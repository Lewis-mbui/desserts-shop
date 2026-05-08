import type { Product } from "../contexts/ProductsProvider"
import cartIcon from '../assets/images/icon-add-to-cart.svg';
import useCart from "../hooks/useCart";

type Props = Product;

const ProductCard = ({ id, image, name, category, price }: Props) => {
  const { mobile, tablet, desktop } = image;

  const { dispatch, state: { cart } } = useCart();
  const item = cart.find(item => item.id === id);

  const handleAddItem = () => {
    dispatch({ type: "ADD", item: { id, name, price } })
  }

  const handleRemoveItem = () => {
    if (item?.quantity === 1) dispatch({ type: 'REMOVE', id })
    else dispatch({ type: 'DECREMENT', id })
  }

  return (
    <li className={`product ${item ? 'is-added' : ''}`}>
      <div className="product__image-container">
        <picture>
          <source media="(width >= 900px)" srcSet={desktop} />
          <source media="(width >= 600px)" srcSet={tablet} />
          <img className="product__image" src={mobile} alt={`A picture of a ${name}`} />
        </picture>
        <button onClick={handleAddItem} className="btn btn--outline">
          <img src={cartIcon} alt="" />
          Add to Cart
        </button>
        <div className="button-group">
          <button onClick={handleRemoveItem} className="btn btn--primary btn--decrement"></button>
          <span>{item?.quantity}</span>
          <button onClick={handleAddItem} className="btn btn--primary btn--increment"></button>
        </div>
      </div>
      <div className="product__content">
        <p className="product__category">{category}</p>
        <p className="product__name">{name}</p>
        <p className="product__price">{`$${price.toFixed(2)}`}</p>
      </div>
    </li>
  )
}

export default ProductCard
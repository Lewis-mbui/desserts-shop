import type { Product } from "../contexts/ProductsProvider"
import cartIcon from '../assets/images/icon-add-to-cart.svg';

type Props = Product;

const ProductCard = ({ id, image, name, category, price }: Props) => {
  const { mobile, tablet, desktop } = image;

  return (
    <li className="product">
      <div className="product__image-container">
        <picture>
          <source media="(width >= 900px)" srcSet={desktop} />
          <source media="(width >= 600px)" srcSet={tablet} />
          <img src={mobile} alt={`A picture of a ${name}`} />
        </picture>
        <button className="btn btn--outline">
          <img src={cartIcon} alt="" />
          Add to Cart
        </button>
      </div>
      <div className="product__content">
        <p className="product__category">{category}</p>
        <p className="product__name">{name}</p>
        <p className="product__price">{`$${price}`}</p>
      </div>
    </li>
  )
}

export default ProductCard
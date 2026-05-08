import getProduct from "../utils/getProduct";
import getTotalPerItem from "../utils/getTotalPerItem";

interface Props {
  id: string;
  quantity: number;
  price: number;
  name: string;
}


const ConfirmationItem = ({ id, quantity, price, name }: Props) => {
  const totalPriceStr = getTotalPerItem(price, quantity);
  const product = getProduct(id);

  if (!product) return null;

  return (
    <li className="confirmation__item">
      <div className="confirmation__item-image-container">
        <img className="confirmation__image" src={product.image.thumbnail} alt={`An image of ${name}`} />
      </div>
      <div className="confirmation__item-info">
        <p className="confirmation__item-name">{name}</p>
        <div className="confirmation__pricing">
          <p className="confirmation__quantity">{quantity}x</p>
          <p className="confirmation__unit-price">@{price.toFixed(2)}</p>
        </div>
      </div>
      <p className="confirmation__total">${totalPriceStr}</p>
    </li>
  )
}

export default ConfirmationItem
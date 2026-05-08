import useCart from "../hooks/useCart";

interface Props {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

const CartItem = ({ name, quantity, price, id }: Props) => {
  const { dispatch } = useCart();
  const priceString = price.toFixed(2);
  const totalPriceString = (price * quantity).toFixed(2)

  return (
    <li className="cart__item">
      <div className="cart__item-content">
        <p className="item__name">{name}</p>
        <div className="item__info">
          <p className='item__quantity'>{quantity}x</p>
          <p className="item__unit-">@ ${priceString}</p>
          <div className="item__total-price">${totalPriceString}</div>
        </div>
      </div>
      <button onClick={() => dispatch({ type: 'REMOVE', id })} className="btn btn--remove"></button>
    </li>
  )
}

export default CartItem
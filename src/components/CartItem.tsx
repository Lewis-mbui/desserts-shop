interface Props {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

const CartItem = ({ name, quantity, price }: Props) => {
  return (
    <li className="cart__item">
      <div className="cart__item-content">
        <p className="item__name">{name}</p>
        <div className="item__info">
          <p className='item__quantity'>{quantity}x</p>
          <p className="item__unit-">@ ${price}</p>
          <div className="item__total-price">$5.50</div>
        </div>
      </div>
      <button className="btn btn--remove"></button>
    </li>
  )
}

export default CartItem
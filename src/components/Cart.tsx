import placeholderImage from '../assets/images/illustration-empty-cart.svg';
import carbonIcon from '../assets/images/icon-carbon-neutral.svg';
import useCart from '../hooks/useCart';
import CartItem from './CartItem';

const Cart = () => {
  const { state: { cart } } = useCart();

  const isEmpty = cart.length ? false : true;

  return (
    <div className="cart">
      <h2 className='cart__title'>Your Cart ({cart.length})</h2>
      {isEmpty && <div className="cart__info">
        <img src={placeholderImage} alt="" />
        <p className="cart__info-text">Your added items will appear here</p>
      </div>}
      {!isEmpty && <div className='cart__display'>
        <ul className="cart__items" role="list">
          {cart.map(item => <CartItem key={item.id} id={item.id} name={item.name} price={item.price} quantity={item.quantity} />)}
          {/* <li className="cart__item">
            <div className="cart__item-content">
              <p className="item__name">Classic Tiramisu</p>
              <div className="item__info">
                <p className='item__quantity'>1x</p>
                <p className="item__unit-">@ $5.50</p>
                <div className="item__total-price">$5.50</div>
              </div>
            </div>
            <button className="btn btn--remove"></button>
          </li>
          <li className="cart__item">
            <div className="cart__item-content">
              <p className="item__name">Classic Tiramisu</p>
              <div className="item__info">
                <p className='item__quantity'>1x</p>
                <p className="item__unit-">@ $5.50</p>
                <div className="item__total-price">$5.50</div>
              </div>
            </div>
            <button className="btn btn--remove"></button>
          </li> */}
        </ul>
        <div className="order__summary">
          <p>Order Total</p>
          <p className="order__total">$46.50</p>
        </div>
        <div className="delivery-info">
          <img src={carbonIcon} alt="" />
          <p>This is a <span className="text--bold">cabon-neutral</span> delivery</p>
        </div>
        <button className="btn btn--primary btn--order">Confirm Order</button>
      </div>}

    </div>
  )
}

export default Cart
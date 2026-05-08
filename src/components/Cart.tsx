import placeholderImage from '../assets/images/illustration-empty-cart.svg';
import carbonIcon from '../assets/images/icon-carbon-neutral.svg';
import useCart from '../hooks/useCart';
import CartItem from './CartItem';
import getCartCount from '../utils/getCartCount';
import getTotalAmount from '../utils/getTotalAmount';

const Cart = () => {
  const { state: { cart } } = useCart();

  const isEmpty = cart.length ? false : true;
  const totalCount = getCartCount(cart);
  const totalAmountStr = getTotalAmount(cart).toFixed(2);

  const handleConfirmOrder = () => {
    const confirmDialog = document.querySelector('.confirmation') as HTMLDialogElement;

    confirmDialog.showModal();
  }

  return (
    <div className="cart">
      <h2 className='cart__title'>Your Cart ({totalCount})</h2>
      {isEmpty && <div className="cart__info">
        <img src={placeholderImage} alt="" />
        <p className="cart__info-text">Your added items will appear here</p>
      </div>}
      {!isEmpty && <div className='cart__display'>
        <ul className="cart__items" role="list">
          {cart.map(item => <CartItem key={item.id} id={item.id} name={item.name} price={item.price} quantity={item.quantity} />)}
        </ul>
        <div className="order__summary">
          <p>Order Total</p>
          <p className="order__total">${totalAmountStr}</p>
        </div>
        <div className="delivery-info">
          <img src={carbonIcon} alt="" />
          <p>This is a <span className="text--bold">cabon-neutral</span> delivery</p>
        </div>
        <button onClick={handleConfirmOrder} className="btn btn--primary btn--order">Confirm Order</button>
      </div>}

    </div>
  )
}

export default Cart
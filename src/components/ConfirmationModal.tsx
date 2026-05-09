import { useRef } from "react";
import confirmedIcon from "../assets/images/icon-order-confirmed.svg";
import useCart from "../hooks/useCart";
import ConfirmationItem from "./ConfirmationItem";
import getTotalAmount from "../utils/getTotalAmount";


const ConfirmationModal = () => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const { state: { cart }, dispatch } = useCart();
  const totalAmountStr = getTotalAmount(cart).toFixed(2);

  const handleClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (!modalRef.current) return;

    const modal = modalRef.current;

    const dimensions = modal.getBoundingClientRect();

    if (
      e.clientX < dimensions.left ||
      e.clientX > dimensions.right ||
      e.clientY < dimensions.top ||
      e.clientY > dimensions.bottom
    ) {
      modal.close();
      dispatch({ type: 'RESET' })
    }
  }

  const handleConfirmOrder = () => {
    dispatch({ type: 'RESET' });
    modalRef.current?.close();
  }

  const handleEscapePressed = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Escape') return;

    dispatch({ type: 'RESET' })
  }

  return (
    <>
      <dialog onClick={handleClick} ref={modalRef} onKeyDown={handleEscapePressed} className="confirmation">
        <header className="confirmation-intro">
          <img src={confirmedIcon} alt="" />
          <h1 tabIndex={0} className="confirmation__title">Order Confirmed</h1>
          <p>We hope you enjoy your food!</p>
        </header>
        <section className="confirmation__details">
          <ul className="confirmation__products-list" role="list">
            {cart.map(item => <ConfirmationItem key={item.id} id={item.id} quantity={item.quantity} price={item.price} name={item.name} />)}
          </ul>
          <div className="confirmation__summary">
            <p>Order Total</p>
            <p className="confirmation__sum">${totalAmountStr}</p>
          </div>
        </section>
        <button onClick={handleConfirmOrder} className="btn btn--primary btn--order">Start New Order</button>
      </dialog>
    </>
  )
}

export default ConfirmationModal
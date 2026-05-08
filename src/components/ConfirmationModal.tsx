import { useRef } from "react";
import confirmedIcon from "../assets/images/icon-order-confirmed.svg";


const ConfirmationModal = () => {
  const modalRef = useRef<HTMLDialogElement>(null);

  const handleClick = () => {
    if (!modalRef.current) return;

    const modal = modalRef.current;
    modal.showModal();
  }

  return (
    <>
      <button onClick={handleClick}>open modal</button>
      <dialog ref={modalRef} className="confirmation">
        <header className="confirmation-intro">
          <img src={confirmedIcon} alt="" />
          <h1 tabIndex={0} className="confirmation__title">Order Confirmed</h1>
          <p>We hope you enjoy your food!</p>
        </header>
        <section className="confirmation__details">
          <ul className="confirmation__products-list" role="list">
            <li className="confirmation__item">
              <div className="confirmation__item-image-container">
                <img className="confirmation__image" src="images/image-tiramisu-thumbnail.jpg" alt="" />
              </div>
              <div className="confirmation__item-info">
                <p className="confirmation__item-name">Classic Tiramisu</p>
                <div className="confirmation__pricing">
                  <p className="confirmation__quantity">1x</p>
                  <p className="confirmation__unit-price">@5.50</p>
                </div>
              </div>
              <p className="confirmation__total">$5.50</p>
            </li>
            <li className="confirmation__item">
              <div className="confirmation__item-image-container">
                <img className="confirmation__image" src="images/image-creme-brulee-thumbnail.jpg" alt="" />
              </div>
              <div className="confirmation__item-info">
                <p className="confirmation__item-name">Vanilla Bean Crème Brûlée</p>
                <div className="confirmation__pricing">
                  <p className="confirmation__quantity">4x</p>
                  <p className="confirmation__unit-price">@7.00</p>
                </div>
              </div>
              <p className="confirmation__total">$28.00</p>
            </li>
          </ul>
          <div className="confirmation__summary">
            <p>Order Total</p>
            <p className="confirmation__sum">$46.50</p>
          </div>
        </section>
        <button onClick={() => modalRef.current?.close()} className="btn btn--primary btn--order">Start New Order</button>
      </dialog>
    </>
  )
}

export default ConfirmationModal
import cartIcon from "./assets/images/icon-add-to-cart.svg";

function App() {
  return (
    <div>
      <div>
        <button className="btn btn--primary btn--order">Start New Order</button>
      </div>
      <div className="button-group">
        <button className="btn btn--primary btn--decrement"></button>
        <span>2</span>
        <button className="btn btn--primary btn--increment"></button>
      </div>

      <div>
        <button className="btn btn--outline">
          <img src={cartIcon} alt="" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default App;

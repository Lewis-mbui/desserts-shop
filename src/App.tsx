import cartIcon from "./assets/images/icon-add-to-cart.svg";
import Cart from "./components/Cart";
import ConfirmationModal from "./components/ConfirmationModal";
import ProductsList from "./components/ProductsList";

function App() {
  return (
    <main>
      <h1>Desserts</h1>
      <ProductsList />
      <Cart />
      <ConfirmationModal />
    </main>
  );
}

export default App;

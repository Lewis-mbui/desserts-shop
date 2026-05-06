import Cart from "./components/Cart";
import ConfirmationModal from "./components/ConfirmationModal";
import ProductsList from "./components/ProductsList";

function App() {
  return (
    <main className="main-grid">
      <h1 className="title">Desserts</h1>
      <ProductsList />
      <Cart />
      <ConfirmationModal />
    </main>
  );
}

export default App;

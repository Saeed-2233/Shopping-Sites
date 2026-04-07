import HomePage from "./page/HomePage";
import ProductDetailsPage from "./page/productdetailspage/ProductDetailsPage";
import CartPage from "./page/cartpage/CartPage";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
// import { useContext } from "react";

function App() {
  // const CartContext = useContext(CartProvider);
  // console.log("Context");
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

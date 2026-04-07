import { createContext, useState, useContext } from "react";

const CartContext = createContext();

const cartData = "cart";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const rawCart = localStorage.getItem(cartData); // string format data return/store
    if (!rawCart) return []; // agr data ha tu parse karo nahi ha tu empty array return
    return JSON.parse(rawCart); // string ko obj/arr ma convert
  });
  localStorage.setItem(cartData, JSON.stringify(cart)); // add a data to localstorage

  const addToCart = (product) => {
    setCart((prevItems) => {
      const existing = prevItems?.find((item) => item.id === product.id);

      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, qty: 1 }];
      }
    });
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const increaseQty = (id) => {
    console.log("increase");
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // // let maxPrice = priceArr.reduce(
  // //   (initialVal, curVal) => Math.max(initialVal, curVal),
  // //   0
  // // );
  // // console.log("Max Price", maxPrice);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        increaseQty,
        decreaseQty,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

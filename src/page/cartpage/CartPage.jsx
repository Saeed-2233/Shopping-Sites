// import React, { useState } from "react";
import { Layout, Input, Badge } from "antd";

import CustomButtons from "../../components/CustomButtons";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
  const { cart, increaseQty, decreaseQty, removeItem, totalItems, totalPrice } =
    useCart();

  if (cart.length === 0) {
    return <p className="text-center text-xl">Cart is empty</p>;
  }
  console.log(cart);
  return (
    <>
      <h2 className="text-center text-4xl font-bold">Shopping Cart</h2>

      <div className="flex flex-col items-center gap-6 mt-6 text-center rounded-2xl">
        {cart.map((item) => (
          <div key={item.id} className="border p-4 w-96">
            <h4 className="text-2xl font-serif">{item.name}</h4>
            <p className="font-bold">Price: ${item.price}</p>
            <p className="font-bold">Quantity: {item.qty}</p>

            <div className="flex gap-4 mt-2 justify-center">
              <CustomButtons
                label="-"
                color="primary"
                variant="solid"
                onClick={() => decreaseQty(item.id)}
              />
              <CustomButtons
                label="+"
                color="cyan"
                variant="solid"
                onClick={() => increaseQty(item.id)}
              />
              <CustomButtons
                label="Remove"
                color="purple"
                variant="solid"
                onClick={() => removeItem(item.id)}
              />
            </div>
          </div>
        ))}

        <div className="mt-6 text-xl font-bold">
          <p>Total Items: {totalItems}</p>
          <p>Total Price: ${totalPrice}</p>
        </div>
      </div>
    </>
  );
};

export default CartPage;

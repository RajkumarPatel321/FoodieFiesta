import React from "react";
import { useAppContext } from "../context/AppContext";

const Cart = () => {
  const { cartItems, setCartItems, currency, delivery_charges } = useAppContext();

  if (!cartItems) return <p className="text-center mt-10">Loading...</p>;

  // Increase quantity
  const increment = (id) => {
    const updated = cartItems.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updated);
  };

  // Decrease quantity
  const decrement = (id) => {
    const updated = cartItems
      .map((item) =>
        item._id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);
    setCartItems(updated);
  };

  // Remove item
  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item._id !== id);
    setCartItems(updated);
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price.H || item.price.S || 0) * item.quantity,
    0
  );

  const total = subtotal + delivery_charges;

  return (
    <div className="pt-10 px-4 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row items-center border rounded p-4 gap-4"
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-32 h-32 object-cover rounded"
              />
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-gray-600">{item.description}</p>
                <p className="font-bold mt-2">
                  {currency} {item.price.H || item.price.S || 0} x {item.quantity} ={" "}
                  {currency} {(item.price.H || item.price.S || 0) * item.quantity}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center mt-2 gap-2">
                  <button
                    onClick={() => decrement(item._id)}
                    className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => increment(item._id)}
                    className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item._id)}
                    className="ml-4 text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Summary */}
          <div className="border-t pt-4 mt-4 flex flex-col sm:flex-row justify-between items-center">
            <div className="text-lg">
              <p>Subtotal: {currency} {subtotal.toFixed(2)}</p>
              <p>Delivery: {currency} {delivery_charges}</p>
              <p className="font-bold text-xl">Total: {currency} {total.toFixed(2)}</p>
            </div>
            <button className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 mt-4 sm:mt-0">
              Checkout
            </button>
          </div>
        </div>
      )}



    </div>
  );
};

export default Cart;
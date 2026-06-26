import { useEffect, useState } from "react";
import API from "../services/api";
import "./Cart.css";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch Cart Items
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCartItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Remove Item
  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      alert("Item Removed");
      fetchCart();
    } catch (error) {
      console.log(error);
      alert("Failed To Remove");
    }
  };

  // Calculate Total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout
  const checkout = async () => {
    try {
      await API.post("/orders", {
        user_id: 1,
        total_amount: total,
      });

      alert("Order Placed Successfully ✅");

      fetchCart();
    } catch (error) {
      console.log(error);
      alert("Checkout Failed");
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <h2>Your Cart is Empty</h2>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src="https://picsum.photos/200"
                  alt={item.title}
                />

                <div className="cart-info">
                  <h2>{item.title}</h2>

                  <p>Quantity: {item.quantity}</p>

                  <h3>Rs {item.price}</h3>

                  <button
                    className="remove"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="summary">
              <h2>Total</h2>

              <h1>Rs {total}</h1>

              <button onClick={checkout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
import React, { useMemo, useContext } from "react";
import { AppContext } from "./AppContext";
import { Link } from "react-router-dom";
import "./style.css";

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeItem } =
    useContext(AppContext);

  const totalPrice = useMemo(() => {
    let calculatedPrice = 0;
    for (const item of cartItems) {
      if (item.price && item.quantity) {
        calculatedPrice += item.price * item.quantity;
      }
    }
    return calculatedPrice;
  }, [cartItems]);

  return (
    <div className="cart-page-wrapper">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/abayapage" className="checkout-link-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cart-product-cell">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-image"
                      />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p className="cart-item-price-mobile">
                          £{item.price.toLocaleString()}
                        </p>
                        <button
                          className="cart-remove-btn"
                          onClick={() => removeItem(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </td>
                  <td>£{item.price.toLocaleString()}</td>
                  <td>
                    <div className="cart-qty-controls">
                      <button onClick={() => decreaseQuantity(item)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item)}>+</button>
                    </div>
                  </td>
                  <td className="cart-item-total">
                    £{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-footer">
            <Link to="/abayapage" className="continue-shopping">
              ← Continue Shopping
            </Link>
            <div className="cart-summary">
              <p className="subtotal-label">Subtotal</p>
              <p className="subtotal-amount">£{totalPrice.toLocaleString()}</p>
              <p className="tax-note">Shipping calculated at checkout</p>
              <Link to="/checkout" className="checkout-link-btn">
                Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

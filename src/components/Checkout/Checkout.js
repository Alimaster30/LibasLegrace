import React, { useState, useContext, useMemo } from "react";
import { AppContext } from "../Products/AppContext";
import { useNavigate } from "react-router-dom";
import StripeCheckout from "./StripeCheckout";
import "./style.css";

const CheckoutPage = () => {
  const { cartItems, clearCart } = useContext(AppContext);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
      0
    );
  }, [cartItems]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !address || !city || !paymentMethod) {
      alert("Please fill in all fields.");
      return;
    }
    if (cartItems.length === 0) {
      alert("Your cart is empty. Please add items before checking out.");
      return;
    }
    
    if (paymentMethod === "creditCard") {
      // Stripe payment will be handled by StripeCheckout component
      return;
    }
    
    // For other payment methods
    alert(
      `Order placed successfully!\n\nThank you, ${fullName}. Your order of £${totalPrice.toLocaleString()} will be shipped to:\n${address}, ${city}`
    );
    clearCart();
    navigate("/");
  };

  const handleStripeSuccess = (paymentMethodId) => {
    alert(
      `Payment successful!\n\nThank you, ${fullName}. Your order of £${totalPrice.toLocaleString()} will be shipped to:\n${address}, ${city}`
    );
    clearCart();
    navigate("/");
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                placeholder="Your full name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                placeholder="+44 7700 900000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                placeholder="City"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              placeholder="Street address, apartment, suite..."
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method</label>
            <select
              id="paymentMethod"
              required
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="">Select</option>
              <option value="cod">Cash on Delivery</option>
              <option value="creditCard">Credit/Debit Card</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>

          {paymentMethod === "creditCard" && (
            <div style={{ marginTop: "20px" }}>
              <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Card Details</h3>
              <StripeCheckout 
                totalAmount={totalPrice}
                cartItems={cartItems}
                onSuccess={handleStripeSuccess}
              />
            </div>
          )}

          {paymentMethod !== "creditCard" && (
            <button type="submit">Place Order</button>
          )}
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>
          {cartItems.length > 0 ? (
            <>
              <ul className="order-items">
                {cartItems.map((item) => (
                  <li key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} className="order-item-img" />
                    <div className="order-item-info">
                      <span className="order-item-name">{item.name}</span>
                      <span className="order-item-qty">×{item.quantity}</span>
                    </div>
                    <span className="order-item-price">
                      £{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="order-totals">
                <div className="order-totals-row">
                  <span>Subtotal</span>
                  <span>£{totalPrice.toLocaleString()}</span>
                </div>
                <div className="order-totals-row">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="order-totals-row order-grand-total">
                  <span>Total</span>
                  <span>£{totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </>
          ) : (
            <p className="empty-order">Your cart is empty.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

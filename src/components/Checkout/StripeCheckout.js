import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";

const stripeKey = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const StripeCheckout = ({ totalAmount, cartItems, onSuccess }) => {
  if (!stripePromise) {
    return (
      <div style={{ padding: "15px", background: "#fff3cd", border: "1px solid #ffc107", borderRadius: "4px" }}>
        <p style={{ margin: 0, fontSize: "14px" }}>Stripe is not configured. Please add REACT_APP_STRIPE_PUBLISHABLE_KEY to your .env file.</p>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm 
        totalAmount={totalAmount} 
        cartItems={cartItems}
        onSuccess={onSuccess}
      />
    </Elements>
  );
};

export default StripeCheckout;

import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const CheckoutForm = ({ totalAmount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);
    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
      return;
    }

    // Simulate payment success (in production, send to backend)
    setTimeout(() => {
      setProcessing(false);
      onSuccess(paymentMethod.id);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "4px" }}>
        <CardElement options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": { color: "#aab7c4" }
            }
          }
        }} />
      </div>
      {error && <p style={{ color: "red", fontSize: "12px", marginTop: "10px" }}>{error}</p>}
      <button 
        type="submit" 
        disabled={!stripe || processing}
        style={{
          marginTop: "15px",
          width: "100%",
          padding: "12px",
          background: processing ? "#ccc" : "#111",
          color: "#fff",
          border: "none",
          cursor: processing ? "not-allowed" : "pointer"
        }}
      >
        {processing ? "Processing..." : `Pay £${totalAmount.toLocaleString()}`}
      </button>
    </form>
  );
};

export default CheckoutForm;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cod");

  function handlePayment() {
    // Dummy payment for this project
    navigate("/confirmation");
  }

  return (
    <div className="payment-page">
      <div className="payment-heading">
        <span className="payment-tag">ONE LAST STEP</span>
        <h1>Complete Your Booking</h1>
        <p>Review your payment method and confirm your reservation.</p>
      </div>

      <div className="payment-layout">
        <section className="payment-card">
          <h2>Payment Method</h2>
          <p className="payment-description">
            Choose how you would like to pay.
          </p>

          <label className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            <span className="payment-icon">💵</span>
            <span>
              <strong>Cash on Delivery</strong>
              <small>Pay when you arrive at the hotel.</small>
            </span>
          </label>

          <label className={`payment-option ${paymentMethod === "upi" ? "selected" : ""}`}>
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={() => setPaymentMethod("upi")}
            />
            <span className="payment-icon">📱</span>
            <span>
              <strong>UPI</strong>
              <small>Dummy UPI payment for this project.</small>
            </span>
          </label>

          <div className="payment-note">
            <span>🔒</span>
            This is a demo checkout. No real payment will be processed.
          </div>

          <div className="payment-actions">
            <button
              className="payment-back"
              onClick={() => navigate("/checkout/travellers")}
            >
              ← Back to Traveller Details
            </button>

            <button
              className="payment-confirm"
              onClick={handlePayment}
            >
              Confirm Booking →
            </button>
          </div>
        </section>

        <aside className="payment-info">
          <div className="payment-info-icon">✈️</div>
          <h2>Your Journey Awaits!</h2>
          <p>
            You're just one step away from completing your hotel
            reservation.
          </p>
          <div className="payment-info-divider"></div>
          <p className="payment-info-bottom">
            Thank you for choosing us for your next adventure.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default Payment;

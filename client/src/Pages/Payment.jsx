import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useBus } from "../context/BusContext";
import { useAuth } from "../context/AuthContext";
import "./css/SeatSelection.css";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { createBooking } = useBus();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const state = location.state || {};
  const { busId, seats = [], totalAmount = 0, discount = 0 } = state;

  if (!busId || seats.length === 0) {
    return (
      <div className="payment-page">
        <h3>No payment data found</h3>
        <p>Please go back and select seats first.</p>
      </div>
    );
  }

  const finalAmount = totalAmount - (discount || 0);

  const handlePay = async () => {
    if (!user) {
      alert("Please login to pay");
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      // call createBooking (this will send payment object to server)
      const booking = await createBooking({ busId, seats, totalAmount, discount });
      // On success, navigate to My Account (or booking success modal)
      navigate('/my-account');
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Payment/Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>Payment</h2>
        <div className="payment-summary">
          <p><strong>Seats:</strong> {seats.join(', ')}</p>
          <p><strong>Amount:</strong> ₹{totalAmount}</p>
          {discount > 0 && <p><strong>Discount:</strong> -₹{discount}</p>}
          <p><strong>Total to pay:</strong> ₹{finalAmount}</p>
        </div>

        <div className="payment-actions">
          <button className="pay-now-btn" onClick={handlePay} disabled={loading}>{loading ? 'Processing...' : `Pay ₹${finalAmount}`}</button>
          <button className="cancel-btn" onClick={() => navigate(-1)} disabled={loading}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

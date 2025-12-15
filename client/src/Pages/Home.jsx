import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../Components/SearchBar.jsx";
import Footer from "../Components/Footer.jsx";
import "./css/Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // When search bar sends data -> navigate to search page
  const handleSearch = (data) => {
    navigate("/search", { state: data });
  };

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState("");

  const handleCouponClick = (couponCode) => {
    if (user) {
      navigator.clipboard.writeText(couponCode);
      setSelectedCoupon(couponCode);
      setShowCouponModal(true);
      setTimeout(() => setShowCouponModal(false), 2000);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="home-container">

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>India's #1 Online Bus Booking Platform</h1>
            <p>Book bus tickets online in just 60 seconds. Choose from 3000+ buses across 100+ cities</p>
            <div className="hero-stats">
              <div className="stat">
                <strong>50M+</strong>
                <span>Happy Customers</span>
              </div>
              <div className="stat">
                <strong>3000+</strong>
                <span>Bus Partners</span>
              </div>
              <div className="stat">
                <strong>100+</strong>
                <span>Cities Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Features */}
      <h2 className="section-title">Why Choose BookMySeat?</h2>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">SECURE</div>
          <h3>Safe & Secure</h3>
          <p>Your safety is our priority. All buses are GPS tracked with CCTV surveillance</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">FAST</div>
          <h3>Quick Booking</h3>
          <p>Book tickets in under 60 seconds with instant confirmation and e-tickets</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">PRICE</div>
          <h3>Best Prices</h3>
          <p>Compare prices across operators and get the best deals with exclusive offers</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">REFUND</div>
          <h3>Easy Cancellation</h3>
          <p>Cancel tickets easily and get instant refunds with our flexible policies</p>
        </div>
      </div>

      {/* Offers */}
      <h2 className="section-title">Special Offers</h2>
      <div className="offers-grid">
        <div className="offer-card">
          <span className="offer-badge">10%</span>
          <h3>FIRST10 - 10% OFF</h3>
          <p>Get 10% off on your first booking. Valid on all routes</p>
          <button className="offer-btn" onClick={() => handleCouponClick("FIRST10")}>Use Code</button>
        </div>
        <div className="offer-card">
          <span className="offer-badge">₹50</span>
          <h3>SAVE50 - ₹50 OFF</h3>
          <p>Flat ₹50 off on bookings above ₹300</p>
          <button className="offer-btn" onClick={() => handleCouponClick("SAVE50")}>Use Code</button>
        </div>
        <div className="offer-card">
          <span className="offer-badge">20%</span>
          <h3>WEEKEND20 - 20% OFF</h3>
          <p>Special weekend offer - 20% off on all bookings</p>
          <button className="offer-btn" onClick={() => handleCouponClick("WEEKEND20")}>Use Code</button>
        </div>
      </div>

      {/* Popular Routes */}
      <h2 className="section-title">Popular Routes</h2>
      <div className="routes-grid">
        <div className="route-card">
          <h4>Chennai → Bangalore</h4>
          <p>Starting from ₹450</p>
          <span className="route-time">6 hours</span>
        </div>
        <div className="route-card">
          <h4>Coimbatore → Chennai</h4>
          <p>Starting from ₹380</p>
          <span className="route-time">8 hours</span>
        </div>
        <div className="route-card">
          <h4>Madurai → Coimbatore</h4>
          <p>Starting from ₹220</p>
          <span className="route-time">3.5 hours</span>
        </div>
        <div className="route-card">
          <h4>Chennai → Hyderabad</h4>
          <p>Starting from ₹650</p>
          <span className="route-time">10 hours</span>
        </div>
      </div>

      <Footer />
      
      {/* Coupon Success Modal */}
      {showCouponModal && (
        <div className="coupon-modal">
          <div className="coupon-modal-content">
            <span className="success-icon">✓</span>
            <p>Coupon code <strong>{selectedCoupon}</strong> copied!</p>
            <small>Use it during booking to get discount</small>
          </div>
        </div>
      )}
    </div>
  );
}

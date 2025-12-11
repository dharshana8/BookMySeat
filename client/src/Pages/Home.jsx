import React from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../Components/SearchBar.jsx";
import "./css/Home.css";

export default function Home() {
  const navigate = useNavigate();

  // When search bar sends data -> navigate to search page
  const handleSearch = (data) => {
    navigate("/search", { state: data });
  };

  return (
    <div className="home-container">

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-text">
          <h1>Book Bus Tickets Easily</h1>
          <p>Fast • Safe • Trusted Travel Partner</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Offers */}
      <h2 className="section-title">Special Offers</h2>
      <div className="offers-grid">
        <div className="offer-card">
          <span>🔥</span>
          <h3>10% OFF</h3>
          <p>On all routes this week</p>
        </div>

        <div className="offer-card">
          <span>💳</span>
          <h3>Cashback Deals</h3>
          <p>Up to ₹150 cashback</p>
        </div>

        <div className="offer-card">
          <span>🚀</span>
          <h3>Super Fast Booking</h3>
          <p>Instant seat confirmation</p>
        </div>
      </div>

      {/* Popular Routes */}
      <h2 className="section-title">Popular Routes</h2>

      <div className="routes-grid">
        <div className="route-card">Chennai → Bangalore</div>
        <div className="route-card">Coimbatore → Chennai</div>
        <div className="route-card">Madurai → Coimbatore</div>
        <div className="route-card">Hyderabad → Chennai</div>
      </div>

    </div>
  );
}

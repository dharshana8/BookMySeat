import React from "react";
import "./css/SearchResults.css";
import { Link } from "react-router-dom";

export default function SearchResults() {
  const buses = [
    { id: 1, operator: "KPN Travels", time: "09:00 PM", price: 750, seats: 28 },
    { id: 2, operator: "SRM Travels", time: "10:30 PM", price: 820, seats: 21 }
  ];

  return (
    <div className="results-page">

      <h1>Available Buses</h1>

      <div className="results-list">
        {buses.map((bus) => (
          <div className="bus-card" key={bus.id}>
            <div className="bus-info">
              <h3>{bus.operator}</h3>
              <p>Departure: {bus.time}</p>
              <p>Seats Left: {bus.seats}</p>
            </div>

            <div className="bus-actions">
              <p className="price">₹{bus.price}</p>
              <Link to={`/seat/${bus.id}`} className="view-btn">
                View Seats
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

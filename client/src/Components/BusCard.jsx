import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./css/BusCard.css";

export default function BusCard({ bus }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const calculateDuration = (departure, arrival) => {
    const dep = new Date(departure);
    const arr = new Date(arrival);
    const diff = arr - dep;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const getDelayedTime = (originalTime, status) => {
    const delayMatch = status.match(/Delayed by (\d+) mins/);
    if (delayMatch) {
      const delayMinutes = parseInt(delayMatch[1]);
      const originalDate = new Date(originalTime);
      const delayedDate = new Date(originalDate.getTime() + delayMinutes * 60000);
      return delayedDate.toISOString();
    }
    return originalTime;
  };

  const handleSelectSeats = () => {
    if (!user) {
      alert("Please login to book tickets");
      navigate("/login");
      return;
    }
    navigate(`/bus/${bus.id}/seats`);
  };

  return (
    <div className="bus-card">
      {bus.imageUrl && (
        <div className="bus-image">
          <img src={bus.imageUrl} alt={bus.name} />
        </div>
      )}
      <div className="bus-header">
        <div className="bus-name">
          <h3>{bus.name}</h3>
          <span className="bus-type">{bus.type}</span>
        </div>
        <div className="bus-rating">
          <span className="rating">★ {bus.rating}</span>
        </div>
      </div>

      <div className="bus-route">
        <div className="route-time">
          <div className="departure">
            <span className="time">{formatTime(bus.departure)}</span>
            <span className="city">{bus.from}</span>
          </div>
          <div className="duration">
            <div className="duration-line"></div>
            <span>{calculateDuration(bus.departure, bus.arrival)}</span>
            {bus.status?.includes('Delayed') && (
              <div className="delay-alert">
                <span className="delay-icon">⚠️</span>
                <span className="delay-text">{bus.status}</span>
              </div>
            )}
          </div>
          <div className="arrival">
            <span className="time">{formatTime(bus.arrival)}</span>
            {bus.status?.includes('Delayed') && (
              <span className="delayed-time">
                (Now: {formatTime(getDelayedTime(bus.arrival, bus.status))})
              </span>
            )}
            <span className="city">{bus.to}</span>
          </div>
        </div>
      </div>

      <div className="bus-details">
        <div className="bus-info">
          <div className="info-item">
            <span className="label">Operator:</span>
            <span>{bus.operator}</span>
          </div>
          <div className="info-item">
            <span className="label">Bus No:</span>
            <span>{bus.busNumber}</span>
          </div>
          <div className="info-item">
            <span className="label">Seats:</span>
            <span>{bus.availableSeats}/{bus.totalSeats} available</span>
          </div>
          <div className="info-item">
            <span className="label">Status:</span>
            <span className={`status ${bus.status?.includes('Delayed') ? 'delayed' : 'ontime'}`}>
              {bus.status || 'On Time'}
            </span>
          </div>
        </div>

        {bus.checkpoints && (
          <div className="checkpoints">
            <span className="checkpoints-label">Route:</span>
            <div className="checkpoints-list">
              {bus.checkpoints.map((checkpoint, index) => (
                <div key={index} className="checkpoint">
                  <span className="checkpoint-time">{checkpoint.time}</span>
                  <span className="checkpoint-name">{checkpoint.name}</span>
                  {checkpoint.type === 'stop' && <span className="stop-indicator">•</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="amenities">
          <span className="amenities-label">Amenities:</span>
          <div className="amenities-list">
            {bus.amenities?.slice(0, 4).map((amenity, index) => (
              <span key={index} className="amenity-tag">{amenity}</span>
            ))}
            {bus.amenities?.length > 4 && (
              <span className="amenity-more">+{bus.amenities.length - 4} more</span>
            )}
          </div>
        </div>
      </div>

      <div className="bus-footer">
        <div className="price-section">
          <span className="price">₹{bus.fare}</span>
          <span className="per-seat">per seat</span>
          <div className="duration-info">
            <small>Duration: {calculateDuration(bus.departure, bus.arrival)}</small>
          </div>
        </div>
        <div className="action-buttons">
          <button className="track-btn" title="Track Bus" onClick={() => {
            window.open(`https://maps.google.com/maps?q=${bus.from}+to+${bus.to}+bus+route`, '_blank');
          }}>
            📍 Track
          </button>
          <button 
            className="select-seats-btn"
            onClick={handleSelectSeats}
            disabled={bus.availableSeats === 0}
          >
            {bus.availableSeats === 0 ? "Sold Out" : "Select Seats"}
          </button>
        </div>
      </div>
    </div>
  );
}
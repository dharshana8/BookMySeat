import React, { useState, useEffect } from "react";
import { useBus } from "../context/BusContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import "./css/AdminAddBus.css";

export default function AdminEditBus() {
  const { allBuses, editBus } = useBus();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({
    name: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    fare: "",
    type: "AC Sleeper",
    totalSeats: 40,
    operator: "",
    busNumber: "",
    amenities: [],
    imageUrl: "",
    description: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const bus = allBuses.find(b => b.id === id);
    if (bus) {
      setFormData({
        name: bus.name,
        from: bus.from,
        to: bus.to,
        departure: new Date(bus.departure).toISOString().slice(0, 16),
        arrival: new Date(bus.arrival).toISOString().slice(0, 16),
        fare: bus.fare,
        type: bus.type,
        totalSeats: bus.totalSeats,
        operator: bus.operator,
        busNumber: bus.busNumber,
        amenities: bus.amenities || [],
        imageUrl: bus.imageUrl || "",
        description: bus.description || ""
      });
    }
  }, [id, allBuses]);

  if (!user || user.role !== "admin") {
    navigate("/login");
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const departureDate = new Date(formData.departure);
    const arrivalDate = new Date(formData.arrival);
    const now = new Date();

    if (departureDate <= now) {
      setError("Departure time must be in the future");
      return;
    }

    if (arrivalDate <= departureDate) {
      setError("Arrival time must be after departure time");
      return;
    }

    const updatedBus = {
      ...formData,
      fare: parseInt(formData.fare),
      totalSeats: parseInt(formData.totalSeats),
      departure: departureDate.toISOString(),
      arrival: arrivalDate.toISOString()
    };

    editBus(id, updatedBus);
    navigate("/admin");
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const availableAmenities = [
    "WiFi", "AC", "Charging Point", "Entertainment", "Blanket", 
    "Pillow", "Water Bottle", "Snacks", "Reading Light", "GPS Tracking"
  ];

  return (
    <div className="admin-add-bus">
      <div className="add-bus-header">
        <h1>Edit Bus</h1>
        <p>Update bus information and schedule</p>
      </div>

      <form onSubmit={handleSubmit} className="add-bus-form">
        {error && <div className="form-error">{error}</div>}
        
        <div className="form-grid">
          <div className="form-group">
            <label>Bus Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Bus Number</label>
            <input
              type="text"
              value={formData.busNumber}
              onChange={(e) => setFormData({...formData, busNumber: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>From</label>
            <input
              type="text"
              value={formData.from}
              onChange={(e) => setFormData({...formData, from: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>To</label>
            <input
              type="text"
              value={formData.to}
              onChange={(e) => setFormData({...formData, to: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Departure Date & Time</label>
            <input
              type="datetime-local"
              value={formData.departure}
              onChange={(e) => setFormData({...formData, departure: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Arrival Date & Time</label>
            <input
              type="datetime-local"
              value={formData.arrival}
              onChange={(e) => setFormData({...formData, arrival: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Fare (₹)</label>
            <input
              type="number"
              value={formData.fare}
              onChange={(e) => setFormData({...formData, fare: e.target.value})}
              required
              min="1"
            />
          </div>

          <div className="form-group">
            <label>Bus Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              <option value="AC Sleeper">AC Sleeper</option>
              <option value="Non-AC Sleeper">Non-AC Sleeper</option>
              <option value="AC Seater">AC Seater</option>
              <option value="Non-AC Seater">Non-AC Seater</option>
              <option value="Volvo">Volvo</option>
              <option value="Multi-Axle">Multi-Axle</option>
            </select>
          </div>

          <div className="form-group">
            <label>Total Seats</label>
            <input
              type="number"
              value={formData.totalSeats}
              onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
              required
              min="20"
              max="60"
            />
          </div>

          <div className="form-group">
            <label>Operator</label>
            <input
              type="text"
              value={formData.operator}
              onChange={(e) => setFormData({...formData, operator: e.target.value})}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Bus Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              placeholder="https://example.com/bus-image.jpg"
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Brief description about the bus service..."
              rows="3"
            />
          </div>
        </div>

        <div className="amenities-section">
          <label>Amenities</label>
          <div className="amenities-grid">
            {availableAmenities.map(amenity => (
              <label key={amenity} className="amenity-checkbox">
                <input
                  type="checkbox"
                  checked={formData.amenities.includes(amenity)}
                  onChange={() => handleAmenityChange(amenity)}
                />
                <span>{amenity}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate("/admin")} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Update Bus
          </button>
        </div>
      </form>
    </div>
  );
}
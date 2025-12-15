import React, { useState } from "react";
import { useBus } from "../context/BusContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./css/AdminDashboard.css";

export default function AdminDashBoard() {
  const { buses, allBuses, deleteBus, bookings, editBus, clearBookingHistory, refreshBusData } = useBus();
  const adminBuses = buses; // Use filtered buses (future dates only)
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("buses");
  const [helpTickets, setHelpTickets] = useState(() => {
    return JSON.parse(localStorage.getItem("help_tickets") || "[]");
  });
  const [delayForm, setDelayForm] = useState({ busId: "", delayMinutes: "" });

  const updateTicketStatus = (ticketId, newStatus) => {
    const updatedTickets = helpTickets.map(ticket => 
      ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
    );
    setHelpTickets(updatedTickets);
    localStorage.setItem("help_tickets", JSON.stringify(updatedTickets));
  };

  if (!user || user.role !== "admin") {
    navigate("/login");
    return null;
  }

  const handleDeleteBus = (busId) => {
    if (window.confirm("Are you sure you want to delete this bus?")) {
      deleteBus(busId);
    }
  };

  const handleEditBus = (busId) => {
    navigate(`/admin/edit/${busId}`);
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage buses, bookings, and system settings</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === "buses" ? "tab active" : "tab"}
          onClick={() => setActiveTab("buses")}
        >
          Manage Buses
        </button>
        <button 
          className={activeTab === "bookings" ? "tab active" : "tab"}
          onClick={() => setActiveTab("bookings")}
        >
          View Bookings
        </button>
        <button 
          className={activeTab === "coupons" ? "tab active" : "tab"}
          onClick={() => setActiveTab("coupons")}
        >
          Manage Coupons
        </button>
        <button 
          className={activeTab === "help" ? "tab active" : "tab"}
          onClick={() => setActiveTab("help")}
        >
          Help Tickets
        </button>
        <button 
          className={activeTab === "history" ? "tab active" : "tab"}
          onClick={() => setActiveTab("history")}
        >
          Booking History
        </button>
        <button 
          className={activeTab === "tracking" ? "tab active" : "tab"}
          onClick={() => setActiveTab("tracking")}
        >
          Track Buses
        </button>
        <button 
          className={activeTab === "settings" ? "tab active" : "tab"}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      {activeTab === "buses" && (
        <div className="admin-content">
          <div className="content-header">
            <h2>Bus Management</h2>
            <button className="btn-primary" onClick={() => navigate("/admin/add")}>
              Add New Bus
            </button>
          </div>

          <div className="bus-table">
            <table>
              <thead>
                <tr>
                  <th>Bus Name</th>
                  <th>Route</th>
                  <th>Type</th>
                  <th>Seats</th>
                  <th>Fare</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {adminBuses.map(bus => (
                  <tr key={bus.id}>
                    <td>{bus.name}</td>
                    <td>{bus.from} → {bus.to}</td>
                    <td>{bus.type}</td>
                    <td>{bus.availableSeats}/{bus.totalSeats}</td>
                    <td>₹{bus.fare}</td>
                    <td>
                      <button 
                        className="btn-edit"
                        onClick={() => handleEditBus(bus.id)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => handleDeleteBus(bus.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="admin-content">
          <h2>All Bookings</h2>
          <div className="booking-stats">
            <div className="stat-card">
              <h3>Total Bookings</h3>
              <p>{bookings.length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p>₹{bookings.reduce((sum, b) => sum + b.payment.finalAmount, 0)}</p>
            </div>
            <div className="stat-card">
              <h3>Active Buses</h3>
              <p>{adminBuses.length}</p>
            </div>
          </div>
          
          <div className="admin-bookings">
            {bookings.length > 0 ? bookings.map(booking => (
              <div key={booking.id} className="admin-booking-card">
                <div className="booking-summary">
                  <h4>Booking ID: {booking.id}</h4>
                  <div className="booking-details-grid">
                    <div className="detail-section">
                      <h5>Route & Travel</h5>
                      <p><strong>Route:</strong> {booking.busDetails.from} → {booking.busDetails.to}</p>
                      <p><strong>Bus:</strong> {booking.busDetails.name} ({booking.busDetails.busNumber})</p>
                      <p><strong>Date:</strong> {new Date(booking.busDetails.departure).toLocaleDateString()}</p>
                      <p><strong>Time:</strong> {new Date(booking.busDetails.departure).toLocaleTimeString()}</p>
                      <p><strong>Seats:</strong> {booking.seats.join(", ")}</p>
                    </div>
                    <div className="detail-section">
                      <h5>Customer Details</h5>
                      <p><strong>Name:</strong> {booking.user.name}</p>
                      <p><strong>Email:</strong> {booking.user.email}</p>
                      <p><strong>Booked:</strong> {new Date(booking.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="detail-section">
                      <h5>Payment Details</h5>
                      <p><strong>Total:</strong> ₹{booking.payment.totalAmount}</p>
                      <p><strong>Discount:</strong> ₹{booking.payment.discount}</p>
                      <p><strong>Final:</strong> ₹{booking.payment.finalAmount}</p>
                      <p><strong>Status:</strong> {booking.payment.status}</p>
                    </div>
                  </div>
                </div>
                <div className="booking-admin-actions">
                  <span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span>
                </div>
              </div>
            )) : (
              <div className="no-bookings">
                <p>No bookings found</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "coupons" && (
        <div className="admin-content">
          <h2>Coupon Management</h2>
          <button className="btn-primary">Add New Coupon</button>
          <div className="add-coupon-form">
            <h4>Add New Coupon</h4>
            <div className="coupon-form-grid">
              <input type="text" placeholder="Coupon Code (e.g., SAVE20)" />
              <input type="number" placeholder="Discount Value" />
              <select>
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
              <input type="number" placeholder="Minimum Amount" />
              <button className="btn-primary">Add Coupon</button>
            </div>
          </div>
          
          <div className="coupon-list">
            <div className="coupon-card">
              <h3>FIRST10</h3>
              <p>10% off on first booking</p>
              <span className="coupon-status active">Active</span>
              <button className="btn-delete">Delete</button>
            </div>
            <div className="coupon-card">
              <h3>SAVE50</h3>
              <p>₹50 off on bookings above ₹300</p>
              <span className="coupon-status active">Active</span>
              <button className="btn-delete">Delete</button>
            </div>
            <div className="coupon-card">
              <h3>WEEKEND20</h3>
              <p>20% off on weekend bookings</p>
              <span className="coupon-status active">Active</span>
              <button className="btn-delete">Delete</button>
            </div>
          </div>
        </div>
      )}
      {activeTab === "help" && (
        <div className="admin-content">
          <h2>Help & Support Tickets</h2>
          {helpTickets.length > 0 ? (
            <div className="tickets-list">
              {helpTickets.map(ticket => (
                <div key={ticket.id} className="ticket-card">
                  <div className="ticket-header">
                    <div className="ticket-info">
                      <h3>{ticket.subject}</h3>
                      <span className={`ticket-type ${ticket.type}`}>{ticket.type}</span>
                    </div>
                    <div className="ticket-status">
                      <select 
                        value={ticket.status} 
                        onChange={(e) => updateTicketStatus(ticket.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="ticket-details">
                    <div className="customer-info">
                      <p><strong>Customer:</strong> {ticket.name}</p>
                      <p><strong>Email:</strong> {ticket.email}</p>
                      <p><strong>Date:</strong> {new Date(ticket.createdAt).toLocaleDateString()}</p>
                    </div>
                    
                    <div className="ticket-message">
                      <p><strong>Message:</strong></p>
                      <p>{ticket.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-tickets">
              <p>No help tickets submitted yet.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "history" && (
        <div className="admin-content">
          <div className="content-header">
            <h2>All Booking History</h2>
            <div style={{display: 'flex', gap: '12px'}}>
              <button 
                className="btn-delete"
                onClick={() => {
                  if (window.confirm("Are you sure you want to clear all booking history? This action cannot be undone.")) {
                    clearBookingHistory();
                  }
                }}
              >
                Clear History
              </button>
              <button 
                className="btn-primary"
                onClick={() => {
                  if (window.confirm("Refresh bus data? This will reload all buses from the latest data.")) {
                    refreshBusData();
                  }
                }}
              >
                Refresh Bus Data
              </button>
            </div>
          </div>
          <div className="admin-bookings">
            {bookings.length > 0 ? bookings.map(booking => (
              <div key={booking.id} className="admin-booking-card">
                <div className="booking-summary">
                  <h4>{booking.busDetails.from} → {booking.busDetails.to}</h4>
                  <p>Customer: {booking.user.name} ({booking.user.email})</p>
                  <p>Bus: {booking.busDetails.name} • Seats: {booking.seats.join(", ")}</p>
                  <p>Amount: ₹{booking.payment.finalAmount}</p>
                  <small>Booked: {new Date(booking.createdAt).toLocaleString()}</small>
                </div>
                <div className="booking-admin-actions">
                  <span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span>
                </div>
              </div>
            )) : (
              <div className="no-bookings">
                <p>No booking history available</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "tracking" && (
        <div className="admin-content">
          <h2>Bus Tracking & Delay Management</h2>
          
          {/* Delay Management Form */}
          <div className="delay-management">
            <h3>Update Bus Status</h3>
            <div className="delay-form">
              <select 
                value={delayForm.busId} 
                onChange={(e) => setDelayForm({...delayForm, busId: e.target.value})}
              >
                <option value="">Select Bus</option>
                {adminBuses.map(bus => (
                  <option key={bus.id} value={bus.id}>
                    {bus.name} - {bus.from} → {bus.to}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Delay in minutes (0 for on-time)"
                value={delayForm.delayMinutes}
                onChange={(e) => setDelayForm({...delayForm, delayMinutes: e.target.value})}
              />
              <button 
                className="btn-primary"
                onClick={() => {
                  if (delayForm.busId && delayForm.delayMinutes !== "") {
                    const delayMinutes = parseInt(delayForm.delayMinutes);
                    const newStatus = delayMinutes > 0 ? `Delayed by ${delayMinutes} mins` : "On Time";
                    editBus(delayForm.busId, { status: newStatus });
                    setDelayForm({ busId: "", delayMinutes: "" });
                  }
                }}
              >
                Update Status
              </button>
            </div>
          </div>
          
          <div className="tracking-grid">
            {adminBuses.map(bus => {
              const delayMatch = bus.status?.match(/Delayed by (\\d+) mins/);
              const delayMinutes = delayMatch ? parseInt(delayMatch[1]) : 0;
              const originalArrival = new Date(bus.arrival);
              const newArrival = new Date(originalArrival.getTime() + delayMinutes * 60000);
              
              return (
                <div key={bus.id} className="tracking-card">
                  <div className="bus-tracking-info">
                    <h4>{bus.name}</h4>
                    <p><strong>Route:</strong> {bus.from} → {bus.to}</p>
                    <p><strong>Bus No:</strong> {bus.busNumber}</p>
                    <p><strong>Scheduled Departure:</strong> {new Date(bus.departure).toLocaleTimeString()}</p>
                    <p><strong>Scheduled Arrival:</strong> {originalArrival.toLocaleTimeString()}</p>
                    {delayMinutes > 0 && (
                      <p><strong>New Arrival:</strong> <span className="delayed-time">{newArrival.toLocaleTimeString()}</span></p>
                    )}
                  </div>
                  <div className="tracking-status">
                    <span className={`track-status ${bus.status?.includes('Delayed') ? 'delayed' : 'ontime'}`}>
                      {bus.status || 'On Time'}
                    </span>
                    <button 
                      className="track-live-btn" 
                      onClick={() => window.open(`https://maps.google.com/maps?q=${bus.from}+to+${bus.to}+bus+route`, '_blank')}
                    >
                      Live Track
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="admin-content">
          <h2>Admin Settings</h2>
          <div className="settings-grid">
            <div className="setting-card">
              <h3>Language & Region</h3>
              <div className="setting-item">
                <label>Language</label>
                <select defaultValue="en">
                  <option value="en">English</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Currency</label>
                <select defaultValue="inr">
                  <option value="inr">Indian Rupee (₹)</option>
                </select>
              </div>
            </div>
            
            <div className="setting-card">
              <h3>Payment Settings</h3>
              <div className="setting-item">
                <label>Bank Account Number</label>
                <input type="text" placeholder="Enter bank account number" />
              </div>
              <div className="setting-item">
                <label>IFSC Code</label>
                <input type="text" placeholder="Enter IFSC code" />
              </div>
              <div className="setting-item">
                <label>UPI ID</label>
                <input type="text" placeholder="Enter UPI ID" />
              </div>
            </div>
            
            <div className="setting-card">
              <h3>Business Settings</h3>
              <div className="setting-item">
                <label>Company Name</label>
                <input type="text" defaultValue="BookMySeat" />
              </div>
              <div className="setting-item">
                <label>Support Email</label>
                <input type="email" defaultValue="support@bookmyseat.com" />
              </div>
              <div className="setting-item">
                <label>Commission Rate (%)</label>
                <input type="number" defaultValue="5" min="0" max="20" />
              </div>
            </div>
            
            <div className="setting-card">
              <h3>Notification Settings</h3>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Email notifications for new bookings
                </label>
              </div>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  SMS alerts for cancellations
                </label>
              </div>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  Daily revenue reports
                </label>
              </div>
            </div>
          </div>
          
          <div className="settings-actions">
            <button className="btn-primary">Save Settings</button>
            <button className="btn-secondary">Reset to Default</button>
          </div>
        </div>
      )}
    </div>
  );
}
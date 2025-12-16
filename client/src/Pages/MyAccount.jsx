import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useBus } from "../context/BusContext";
import { useTodo } from "../context/TodoContext";
import { useNavigate } from "react-router-dom";
import "./css/MyAccount.css";

function TodoSection() {
  const { user } = useAuth();
  const { getUserTodos, addTodo, toggleTodo, deleteTodo } = useTodo();
  const [newTodo, setNewTodo] = React.useState("");
  
  const userTodos = getUserTodos(user.id);
  
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      addTodo(user.id, newTodo.trim(), "travel");
      setNewTodo("");
    }
  };

  return (
    <div className="todos-section">
      <h2>Travel Planner</h2>
      <p>Organize your travel tasks and plans</p>

      <form onSubmit={handleAddTodo} style={{marginBottom: '20px'}}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a travel task..."
          style={{padding: '10px', marginRight: '10px', width: '300px'}}
        />
        <button type="submit" style={{padding: '10px 20px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px'}}>Add Task</button>
      </form>

      <div>
        {userTodos.length > 0 ? (
          userTodos.map(todo => (
            <div key={todo.id} style={{padding: '10px', border: '1px solid #eee', margin: '10px 0', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '10px'}}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span style={{flex: 1, textDecoration: todo.completed ? 'line-through' : 'none'}}>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)} style={{background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px'}}>Delete</button>
            </div>
          ))
        ) : (
          <p>No tasks yet. Add your first travel task above!</p>
        )}
      </div>

      <div style={{marginTop: '20px', display: 'flex', gap: '20px'}}>
        <div>Total: {userTodos.length}</div>
        <div>Completed: {userTodos.filter(t => t.completed).length}</div>
        <div>Pending: {userTodos.filter(t => !t.completed).length}</div>
      </div>
    </div>
  );
}

export default function MyAccount() {
  const { user, logout, updateProfile } = useAuth();
  const { getUserBookings, cancelBooking } = useBus();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("bookings");
  const [editMode, setEditMode] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: ""
  });
  const [language, setLanguage] = useState("English");

  const downloadTicket = async (booking) => {
    try {
      const moduleName = 'jspdf';
      const { jsPDF } = await import(/* @vite-ignore */ moduleName);
      const doc = new jsPDF();
      const busInfo = booking.busDetails || booking.bus || {};
      const lines = [
        'BookMySeat - Booking Confirmation',
        `Booking ID: ${booking.id}`,
        '',
        `Passenger: ${booking.user?.name || 'N/A'}`,
        `Email: ${booking.user?.email || 'N/A'}`,
        `Route: ${busInfo.from || 'N/A'} → ${busInfo.to || 'N/A'}`,
        `Date: ${new Date(busInfo.departure || booking.createdAt || Date.now()).toLocaleString()}`,
        `Seats: ${booking.seats.join(', ')}`,
        `Total: ₹${booking.payment?.totalAmount || 0}`,
        `Discount: ₹${booking.payment?.discount || 0}`,
        `Final: ₹${booking.payment?.finalAmount || 0}`
      ];
      doc.setFontSize(12);
      let y = 20;
      lines.forEach(line => {
        doc.text(line, 15, y);
        y += 8;
      });
      doc.save(`BookMySeat_Ticket_${booking.id}.pdf`);
    } catch (e) {
      console.warn('downloadTicket fallback:', e?.message || e);
      // Fallback to text download
      const content = `BOOKING CONFIRMATION\n\nBooking ID: ${booking.id}\n\nPassenger: ${booking.user?.name || ''}\nEmail: ${booking.user?.email || ''}\nRoute: ${booking.busDetails?.from || ''} → ${booking.busDetails?.to || ''}\nDate: ${new Date(booking.busDetails?.departure || booking.createdAt || Date.now()).toLocaleString()}\nSeats: ${booking.seats.join(', ')}\nTotal Amount: ₹${booking.payment?.totalAmount || 0}\nDiscount: ₹${booking.payment?.discount || 0}\nFinal Amount: ₹${booking.payment?.finalAmount || 0}\n`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BookMySeat_Ticket_${booking.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  const [userBookings, setUserBookings] = useState([]);

  React.useEffect(() => {
    // Clear all existing bookings
    setUserBookings([]);
  }, [user]);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    try {
      const updates = { name: profileForm.name, email: profileForm.email };
      if (profileForm.password) updates.password = profileForm.password;
      updateProfile(updates);
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      // In a real app, you'd call an API to delete the account
      logout();
      navigate("/");
      alert("Account deleted successfully");
    }
  };

  const handleCancelBooking = async (booking) => {
    if (!window.confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) return;
    try{
      const res = await cancelBooking(booking._id || booking.id);
      alert(`Booking cancelled successfully!\nRefund of ₹${res.refundAmount} (${res.refundPercentage}%) will be processed within 5-7 business days.`);
      // refresh bookings shown
      const data = await getUserBookings();
      setUserBookings(data);
    }catch(err){
      alert(err?.response?.data?.message || err.message || 'Cancel failed');
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="my-account-page">
      <div className="account-container">
        <div className="account-header">
          <h1>My Account</h1>
          <p>Welcome back, {user.name}!</p>
        </div>

        <div className="account-tabs">
          <button 
            className={activeTab === "bookings" ? "tab active" : "tab"}
            onClick={() => setActiveTab("bookings")}
          >
            My Bookings
          </button>
          <button 
            className={activeTab === "todos" ? "tab active" : "tab"}
            onClick={() => setActiveTab("todos")}
          >
            Travel Planner
          </button>
          <button 
            className={activeTab === "profile" ? "tab active" : "tab"}
            onClick={() => setActiveTab("profile")}
          >
            Profile
          </button>
          <button 
            className={activeTab === "settings" ? "tab active" : "tab"}
            onClick={() => setActiveTab("settings")}
          >
            Settings
          </button>
          <button 
            className={activeTab === "history" ? "tab active" : "tab"}
            onClick={() => setActiveTab("history")}
          >
            Travel History
          </button>
        </div>

        <div className="account-content">
          {activeTab === "bookings" && (
            <div className="bookings-section">
              <h2>Your Bookings</h2>
              {userBookings.length > 0 ? (
                <div className="bookings-list">
                  {userBookings.map(booking => {
                    const busInfo = booking.busDetails || booking.bus || {};
                    const departureDate = busInfo.departure ? new Date(busInfo.departure) : null;
                    return (
                    <div key={booking.id} className="booking-card">
                      <div className="booking-header">
                        <h3>{(busInfo.from || 'Unknown')} → {(busInfo.to || 'Unknown')}</h3>
                        <span className={`booking-status ${(booking.status || 'Unknown').toLowerCase()}`}>
                          {booking.status || 'Unknown'}
                        </span>
                      </div>
                      
                      <div className="booking-details">
                        <div className="travel-info">
                          <div className="info-row">
                            <span className="label">Bus:</span>
                            <span>{busInfo.name || 'N/A'} ({busInfo.busNumber || 'N/A'})</span>
                          </div>
                          <div className="info-row">
                            <span className="label">Operator:</span>
                            <span>{busInfo.operator || 'N/A'}</span>
                          </div>
                          <div className="info-row">
                            <span className="label">Travel Date:</span>
                            <span>{departureDate ? departureDate.toLocaleDateString() : 'N/A'}</span>
                          </div>
                          <div className="info-row">
                            <span className="label">Departure:</span>
                            <span>{departureDate ? departureDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}</span>
                          </div>
                          <div className="info-row">
                            <span className="label">Seats:</span>
                            <span>{booking.seats.join(", ")}</span>
                          </div>
                        </div>
                        
                        <div className="payment-info">
                          <div className="info-row">
                            <span className="label">Total Amount:</span>
                            <span>₹{booking.payment?.totalAmount || 0}</span>
                          </div>
                          {booking.payment?.discount > 0 && (
                            <div className="info-row">
                              <span className="label">Discount:</span>
                              <span className="discount">-₹{booking.payment.discount}</span>
                            </div>
                          )}
                          <div className="info-row final-amount">
                            <span className="label">Paid Amount:</span>
                            <span>₹{booking.payment?.finalAmount || 0}</span>
                          </div>
                          <div className="info-row">
                            <span className="label">Payment:</span>
                            <span className="payment-status">{booking.payment?.status || 'N/A'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="booking-footer">
                        <small>Booked on: {new Date(booking.createdAt).toLocaleString()}</small>
                        <div className="booking-actions">
                          <button className="action-btn track-btn">Track Bus</button>
                          <button 
                            className="action-btn download-btn"
                            onClick={() => downloadTicket(booking)}
                          >
                            Download Ticket
                          </button>
                          {booking.status === "Confirmed" && (
                            <button 
                              className="action-btn cancel-btn"
                              onClick={() => handleCancelBooking(booking)}
                            >
                              Cancel Booking
                            </button>
                          )}
                        </div>
                      </div>
                      
                      {/* Cancellation Info for Cancelled Bookings */}
                      {booking.status === "Cancelled" && booking.cancellation && (
                        <div className="cancellation-info">
                          <h4>❌ Booking Cancelled</h4>
                          <div className="cancellation-details">
                            <p><strong>Cancelled on:</strong> {new Date(booking.cancellation.cancelledAt).toLocaleString()}</p>
                            <p><strong>Refund:</strong> ₹{booking.cancellation.refundAmount} ({booking.cancellation.refundPercentage}% of ₹{booking.payment.finalAmount})</p>
                            <p><strong>Status:</strong> Refund will be processed within 5-7 business days</p>
                          </div>
                        </div>
                      )}

                      {/* Live Tracking for Future Trips */}
                      {booking.status === "Confirmed" && departureDate && departureDate > new Date() && (
                        <div className="live-tracking">
                          <h4>📍 Live Tracking</h4>
                          <div className="tracking-info">
                            {busInfo.status?.includes('Delayed') ? (
                              <div className="delay-notification">
                                <span className="delay-icon">⚠️</span>
                                <span>Your bus is delayed. New arrival time: {busInfo.arrival ? new Date(new Date(busInfo.arrival).getTime() + 20*60000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}</span>
                              </div>
                            ) : (
                              <span>✅ Your bus is on time. Departure at {departureDate ? departureDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}</span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {booking.notifications && booking.notifications.length > 0 && (
                        <div className="notifications">
                          <h4>Travel Updates:</h4>
                          {booking.notifications.map((notif, index) => (
                            <div key={index} className="notification">
                              <span>{notif.message}</span>
                              <small>{new Date(notif.time).toLocaleString()}</small>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    );
                  })
                }
                </div>
              ) : (
                <div className="no-bookings">
                  <div className="empty-state">
                    <div className="empty-icon">🚌</div>
                    <h3>No trips booked yet</h3>
                    <p>Start your journey with us! Book your first bus ticket.</p>
                    <button onClick={() => navigate("/")} className="book-now-btn">
                      Book Your First Trip
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "todos" && (
            <TodoSection />
          )}

          {activeTab === "profile" && (
            <div className="profile-section">
              <div className="profile-header">
                <h2>Profile Information</h2>
                <button 
                  className="edit-btn"
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? "Cancel" : "Edit"}
                </button>
              </div>

              {editMode ? (
                <form className="profile-form" onSubmit={handleProfileUpdate}>
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>New Password (optional)</label>
                    <input
                      type="password"
                      value={profileForm.password}
                      onChange={(e) => setProfileForm({...profileForm, password: e.target.value})}
                      placeholder="Leave blank to keep current password"
                    />
                  </div>
                  <button type="submit" className="save-btn">Save Changes</button>
                </form>
              ) : (
                <div className="profile-info">
                  <div className="info-item">
                    <label>Name:</label>
                    <span>{user.name}</span>
                  </div>
                  <div className="info-item">
                    <label>Email:</label>
                    <span>{user.email}</span>
                  </div>
                  <div className="info-item">
                    <label>Role:</label>
                    <span>{user.role}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="settings-section">
              <h2>Settings</h2>
              
              <div className="setting-item">
                <label>Language</label>
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                  className="language-select"
                >
                  <option value="English">English</option>
                </select>
              </div>

              <div className="setting-item">
                <label>Email Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="email-notifications" defaultChecked />
                  <label htmlFor="email-notifications" className="switch"></label>
                </div>
              </div>

              <div className="setting-item">
                <label>SMS Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="sms-notifications" defaultChecked />
                  <label htmlFor="sms-notifications" className="switch"></label>
                </div>
              </div>

              <div className="setting-item">
                <label>Dark Mode</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="dark-mode" />
                  <label htmlFor="dark-mode" className="switch"></label>
                </div>
              </div>

              <div className="setting-item">
                <label>Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="notifications" defaultChecked />
                  <label htmlFor="notifications" className="switch"></label>
                </div>
              </div>

              <div className="danger-zone">
                <h3>Danger Zone</h3>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
                <button className="delete-btn" onClick={handleDeleteAccount}>
                  Delete Account
                </button>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="admin-content">
              <h2>Travel History</h2>
              <div className="history-stats">
                <div className="stat-card">
                  <h3>Total Trips</h3>
                  <p>{userBookings.length}</p>
                </div>
                <div className="stat-card">
                  <h3>Total Spent</h3>
                  <p>₹{userBookings.reduce((sum, b) => sum + (b.payment?.finalAmount || 0), 0)}</p>
                </div>
                <div className="stat-card">
                  <h3>Favorite Route</h3>
                  <p>Chennai → Bangalore</p>
                </div>
              </div>
              
              <div className="travel-timeline">
                {userBookings.map(booking => (
                  <div key={booking.id} className="timeline-item">
                    <div className="timeline-date">
                      {booking.busDetails?.departure ? new Date(booking.busDetails.departure).toLocaleDateString() : 'N/A'}
                    </div>
                    <div className="timeline-content">
                      <h4>{booking.busDetails?.from || 'N/A'} → {booking.busDetails?.to || 'N/A'}</h4>
                      <p>{booking.busDetails?.name || 'N/A'} • Seats: {booking.seats?.join(", ") || 'N/A'}</p>
                      <span className="timeline-amount">₹{booking.payment?.finalAmount || 0}</span>
                      <button className="track-bus-btn" onClick={() => alert(`Tracking ${booking.busDetails?.name || 'Bus'} - Currently at ${booking.busDetails?.from || 'Unknown'}`)}>Track Bus</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
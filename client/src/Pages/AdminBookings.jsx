import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useBus } from "../context/BusContext";
import { useNavigate } from "react-router-dom";
import "./css/AdminBookings.css";

export default function AdminBookings() {
  const { user } = useAuth();
  const { bookings, clearAllBookings } = useBus();
  const navigate = useNavigate();
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
  }, [user, navigate]);

  useEffect(() => {
    const filterBookings = () => {
      let filtered = [...(bookings || [])];

      if (filter !== "all") {
        filtered = filtered.filter(booking => booking.status?.toLowerCase() === filter);
      }

      if (searchTerm) {
        filtered = filtered.filter(booking =>
          booking.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (booking.bus?.from || booking.busDetails?.from)?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (booking.bus?.to || booking.busDetails?.to)?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setFilteredBookings(filtered);
    };

    filterBookings();
  }, [bookings, filter, searchTerm]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return '#27ae60';
      case 'cancelled': return '#e74c3c';
      case 'pending': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (loading) {
    return <div className="admin-loading">Loading bookings...</div>;
  }

  return (
    <div className="admin-bookings-page">
        <div className="admin-bookings-header">
          <h1>All Bookings</h1>
          <div className="bookings-summary">
            <span className="total-count">{(bookings || []).length} total bookings</span>
            <button
              className="reset-btn"
              onClick={async () => {
                if (window.confirm('WARNING: This will delete ALL booking history for ALL users. This action cannot be undone. Are you sure?')) {
                  try {
                    console.log('Starting booking reset...');
                    const result = await clearAllBookings();
                    console.log('Reset result:', result);
                    alert(result.message || 'All bookings have been cleared.');
                    window.location.reload();
                  } catch (e) {
                    console.error('Reset error:', e);
                    alert('Failed to clear bookings: ' + e.message);
                  }
                }
              }}
            >
              🗑️ Reset All Bookings
            </button>
          </div>
        </div>

      <div className="bookings-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by booking ID, customer name, email, or route..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-tabs">
          <button
            className={filter === "all" ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter("all")}
          >
            All ({(bookings || []).length})
          </button>
          <button
            className={filter === "confirmed" ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter("confirmed")}
          >
            Confirmed ({(bookings || []).filter(b => b.status?.toLowerCase() === 'confirmed').length})
          </button>
          <button
            className={filter === "pending" ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter("pending")}
          >
            Pending ({(bookings || []).filter(b => b.status?.toLowerCase() === 'pending').length})
          </button>
          <button
            className={filter === "cancelled" ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter("cancelled")}
          >
            Cancelled ({(bookings || []).filter(b => b.status?.toLowerCase() === 'cancelled').length})
          </button>
        </div>
      </div>

      <div className="bookings-stats">
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>{formatCurrency((bookings || []).filter(b => b.status !== 'Cancelled').reduce((sum, b) => sum + (b.payment?.finalAmount || 0), 0))}</p>
        </div>
        <div className="stat-card">
          <h3>Total Refunds</h3>
          <p>{formatCurrency((bookings || []).filter(b => b.status === 'Cancelled').reduce((sum, b) => sum + (b.cancellation?.refundAmount || 0), 0))}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Bookings</h3>
          <p>{(bookings || []).filter(b => new Date(b.createdAt).toDateString() === new Date().toDateString()).length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Bookings</h3>
          <p>{(bookings || []).filter(b => b.status?.toLowerCase() === 'confirmed').length}</p>
        </div>
      </div>

      <div className="bookings-table-container">
        {filteredBookings.length === 0 ? (
          <div className="no-bookings">
            <h3>No bookings found</h3>
            <p>No bookings match your current filter criteria.</p>
          </div>
        ) : (
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Route</th>
                <th>Travel Date</th>
                <th>Seats</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Booked On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => {
                const isInvalid = !booking.isValid || !booking.user || !booking.seats;
                const busInfo = booking.bus || booking.busDetails || {};
                
                return (
                <tr key={booking.id} className={isInvalid ? 'invalid-booking' : ''}>
                  <td className="booking-id">
                    {booking.id}
                    {isInvalid && <span className="invalid-badge">Invalid Booking</span>}
                  </td>
                  <td>
                    <div className="customer-info">
                      <div className="customer-name">{booking.user?.name || 'N/A'}</div>
                      <div className="customer-email">{booking.user?.email || 'N/A'}</div>
                    </div>
                  </td>
                  <td>
                    <div className="route-info">
                      <span className="route">{busInfo.from || 'N/A'} → {busInfo.to || 'N/A'}</span>
                      <div className="bus-info">{busInfo.name || 'N/A'}</div>
                    </div>
                  </td>
                  <td>
                    {busInfo.departure ?
                      new Date(busInfo.departure).toLocaleDateString('en-IN') : 'N/A'}
                  </td>
                  <td>
                    <span className="seats-info">{booking.seats?.join(', ') || 'N/A'}</span>
                  </td>
                  <td>
                    <div className="amount-info">
                      <div className="final-amount">{formatCurrency(booking.payment?.finalAmount || 0)}</div>
                      {booking.payment?.discount > 0 && (
                        <div className="discount">-{formatCurrency(booking.payment.discount)}</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: isInvalid ? '#e74c3c' : getStatusColor(booking.status) }}
                    >
                      {isInvalid ? 'Invalid' : (booking.status || 'Unknown')}
                    </span>
                    {booking.status === 'Cancelled' && booking.cancellation && (
                      <div style={{fontSize: '11px', marginTop: '4px', color: '#e74c3c'}}>
                        Refund: {formatCurrency(booking.cancellation.refundAmount)} ({booking.cancellation.refundPercentage}%)
                      </div>
                    )}
                  </td>
                  <td>
                    {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-IN') : 'N/A'}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn view-btn" title="View Details">
                        👁️
                      </button>
                      {!isInvalid && (
                        <>
                          <button className="action-btn edit-btn" title="Edit Booking">
                            ✏️
                          </button>
                          {booking.status?.toLowerCase() === 'confirmed' && (
                            <button className="action-btn cancel-btn" title="Cancel Booking">
                              ❌
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
                );
              })}}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
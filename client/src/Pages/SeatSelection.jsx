import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBus } from "../context/BusContext";
import { useAuth } from "../context/AuthContext";
import "./css/SeatSelection.css";

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { buses, allBuses, createBooking } = useBus();
  const { user } = useAuth();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [couponStatus, setCouponStatus] = useState("");
  const [loadingBooking, setLoadingBooking] = useState(false);

  // Try to find the bus in allBuses (includes past departures) first; fallback to available `buses`
  const bus = (allBuses || []).find(b => b.id === id) || (buses || []).find(b => b.id === id);

  if (!bus) {
    return <div>Bus not found — the selected bus may no longer be available. Please go back to search and try a different date.</div>;
  }

  if (!user) {
    alert("Please login to book tickets");
    navigate("/login");
    return null;
  }

  const generateSeats = () => {
    const seats = [];
    const layout = bus.seatLayout || "2+2";
    const [left, right] = layout.split("+").map(Number);
    const totalCols = left + right;
    const rows = Math.ceil(bus.totalSeats / totalCols);

    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      
      // Left side seats
      for (let col = 1; col <= left; col++) {
        const seatNumber = `${row}${String.fromCharCode(64 + col)}`;
        if (seats.length < bus.totalSeats) {
          rowSeats.push({
            number: seatNumber,
            isBooked: bus.bookedSeats.includes(seatNumber),
            isSelected: selectedSeats.includes(seatNumber),
            side: "left"
          });
        }
      }
      
      // Aisle space
      rowSeats.push({ isAisle: true });
      
      // Right side seats
      for (let col = 1; col <= right; col++) {
        const seatNumber = `${row}${String.fromCharCode(64 + left + col)}`;
        if (seats.length < bus.totalSeats) {
          rowSeats.push({
            number: seatNumber,
            isBooked: bus.bookedSeats.includes(seatNumber),
            isSelected: selectedSeats.includes(seatNumber),
            side: "right"
          });
        }
      }
      
      seats.push(rowSeats);
    }
    
    return seats;
  };

  const handleSeatClick = (seatNumber) => {
    // Validate seat number format
    if (typeof seatNumber !== 'string' || !/^\d+[A-Z]$/.test(seatNumber)) {
      console.error('Invalid seat number format:', seatNumber);
      return;
    }
    
    if (bus.bookedSeats.includes(seatNumber)) return;
    
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length < 6) { // Max 6 seats per booking
        setSelectedSeats([...selectedSeats, seatNumber]);
      } else {
        alert("Maximum 6 seats can be selected");
      }
    }
  };

  const applyCoupon = () => {
    // Validate coupon code input
    if (typeof couponCode !== 'string' || couponCode.length > 20 || !/^[A-Z0-9]+$/i.test(couponCode)) {
      setCouponMessage("Invalid coupon code format");
      setCouponStatus("error");
      setTimeout(() => setCouponMessage(""), 3000);
      return;
    }
    
    const coupons = {
      "FIRST10": { discount: 10, type: "percentage", minAmount: 200 },
      "SAVE50": { discount: 50, type: "fixed", minAmount: 300 },
      "WEEKEND20": { discount: 20, type: "percentage", minAmount: 400 }
    };
    
    const coupon = coupons[couponCode.toUpperCase()];
    const totalAmount = selectedSeats.length * bus.fare;
    
    if (!coupon) {
      setCouponMessage("Invalid coupon code");
      setCouponStatus("error");
      setTimeout(() => setCouponMessage(""), 3000);
      return;
    }
    
    if (totalAmount < coupon.minAmount) {
      setCouponMessage(`Minimum booking amount should be ₹${coupon.minAmount}`);
      setCouponStatus("error");
      setTimeout(() => setCouponMessage(""), 3000);
      return;
    }
    
    if (coupon.type === "percentage") {
      setDiscount((totalAmount * coupon.discount) / 100);
    } else {
      setDiscount(coupon.discount);
    }
    
    setCouponMessage(`Coupon ${couponCode.toUpperCase()} applied! You saved ₹${coupon.type === "percentage" ? Math.round((totalAmount * coupon.discount) / 100) : coupon.discount}`);
    setCouponStatus("success");
    setTimeout(() => setCouponMessage(""), 3000);
  };

  const generatePDF = async (booking) => {
    try {
      // Use a dynamic expression so Vite's import analysis won't try to resolve when jspdf is not installed
      const moduleName = 'jspdf';
      const { jsPDF } = await import(/* @vite-ignore */ moduleName);
      const doc = new jsPDF();
      const lines = [];
      lines.push('BookMySeat - Booking Confirmation');
      lines.push('Booking ID: ' + booking.id);
      lines.push('');
      lines.push('Passenger: ' + (booking.user?.name || 'N/A'));
      lines.push('Email: ' + (booking.user?.email || 'N/A'));
      const busInfo = booking.bus || booking.busDetails || bus;
      lines.push('Route: ' + (busInfo?.from || 'N/A') + ' → ' + (busInfo?.to || 'N/A'));
      lines.push('Date: ' + new Date(busInfo?.departure || booking.createdAt || Date.now()).toLocaleString());
      lines.push('Seats: ' + booking.seats.join(', '));
      lines.push('Total Amount: ₹' + booking.payment.totalAmount);
      lines.push('Discount: ₹' + booking.payment.discount);
      lines.push('Final Amount: ₹' + booking.payment.finalAmount);

      doc.setFontSize(14);
      let y = 20;
      lines.forEach(line => {
        doc.text(line, 15, y);
        y += 10;
      });
      doc.save(`BookMySeat_Ticket_${booking.id}.pdf`);
    } catch (e) {
      console.warn('generatePDF: jsPDF import failed:', e?.message || e);
      // If jsPDF failed to resolve (dev-time import error), instruct the developer
      if ((e && String(e).includes('Failed to resolve import "jspdf"')) || (e && e.code === 'ERR_MODULE_NOT_FOUND')) {
        alert('PDF generator not installed. Run `cd client && npm install jspdf` and restart the dev server. Falling back to HTML download.');
      }

      // Fallback to HTML download if jspdf is not available
      const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
      };
      const pdfContent = `<!DOCTYPE html><html><body><h2>Booking ${escapeHtml(String(booking.id))}</h2><p>Seats: ${escapeHtml(booking.seats.join(', '))}</p><p>Route: ${escapeHtml(booking.busDetails.from)} → ${escapeHtml(booking.busDetails.to)}</p><p>Amount: ₹${escapeHtml(String(booking.payment.finalAmount))}</p></body></html>`;
      const blob = new Blob([pdfContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BookMySeat_Ticket_${booking.id}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }

    if (!user) {
      alert("Please login to book tickets");
      navigate('/login');
      return;
    }

    setLoadingBooking(true);
    try{
      const booking = await createBooking({
        busId: bus.id,
        seats: selectedSeats,
        totalAmount: totalAmount,
        discount: discount
      });
      setCurrentBooking(booking);
      setShowBookingSuccess(true);
    }catch(err){
      console.error('booking failed client:', err);
      const serverMsg = err?.response?.data?.message;
      const serverErr = err?.response?.data?.error;
      alert(`${serverMsg || err.message || 'Booking failed'}${serverErr ? `: ${serverErr}` : ''}`);
    }finally{
      setLoadingBooking(false);
    }
  };

  const handleDownloadTicket = () => {
    generatePDF(currentBooking);
  };

  const handleCloseModal = () => {
    setShowBookingSuccess(false);
    navigate("/my-account");
  };

  const totalAmount = selectedSeats.length * bus.fare;
  const finalAmount = totalAmount - discount;
  const seatLayout = generateSeats();

  return (
    <div className="seat-selection-page">
      <div className="seat-container">
        <div className="bus-info">
          <h2>{bus.name}</h2>
          <p>{bus.from} → {bus.to}</p>
          <p>{new Date(bus.departure).toLocaleString()}</p>
          <div className="bus-details">
            <span className="bus-type">{bus.type}</span>
            <span className="seat-layout">Layout: {bus.seatLayout}</span>
            <span className="fare">₹{bus.fare} per seat</span>
          </div>
        </div>

        <div className="seat-map-container">
          <div className="seat-legend">
            <div className="legend-item">
              <div className="seat available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"></div>
              <span>Booked</span>
            </div>
          </div>

          <div className="bus-layout">
            <div className="driver-section">
              <div className="steering">🚗</div>
              <span>Driver</span>
            </div>
            
            <div className="seat-grid">
              {seatLayout.map((row, rowIndex) => (
                <div key={rowIndex} className="seat-row">
                  {row.map((seat, seatIndex) => (
                    seat.isAisle ? (
                      <div key={seatIndex} className="aisle"></div>
                    ) : (
                      <div
                        key={seatIndex}
                        className={`seat ${seat.isBooked ? 'booked' : seat.isSelected ? 'selected' : 'available'}`}
                        onClick={() => handleSeatClick(seat.number)}
                      >
                        {seat.number}
                      </div>
                    )
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <div className="selected-seats">
            <strong>Selected Seats:</strong> {selectedSeats.join(", ") || "None"}
          </div>
          
          <div className="coupon-section">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button onClick={applyCoupon} className="apply-coupon">Apply</button>
            {couponMessage && (
              <div className={`coupon-message ${couponStatus}`}>
                {couponMessage}
              </div>
            )}
          </div>
          
          <div className="amount-breakdown">
            <div className="amount-row">
              <span>Seats ({selectedSeats.length})</span>
              <span>₹{totalAmount}</span>
            </div>
            {discount > 0 && (
              <div className="amount-row discount">
                <span>Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="amount-row total">
              <span>Total Amount</span>
              <span>₹{finalAmount}</span>
            </div>
          </div>
          
          <button 
            className="book-now-btn"
            onClick={handleBooking}
            disabled={selectedSeats.length === 0}
          >
            Book Now (₹{finalAmount})
          </button>
        </div>
      </div>

      {/* Booking Success Modal */}
      {showBookingSuccess && (
        <div className="booking-modal-overlay">
          <div className="booking-modal">
            <div className="modal-header">
              <h2>✓ Booking Confirmed!</h2>
              <p>Your ticket has been booked successfully</p>
            </div>
            
            <div className="modal-content">
              <div className="booking-details">
                <p><strong>Booking ID:</strong> {currentBooking?.id}</p>
                <p><strong>Route:</strong> {bus.from} → {bus.to}</p>
                <p><strong>Seats:</strong> {selectedSeats.join(", ")}</p>
                <p><strong>Amount Paid:</strong> ₹{finalAmount}</p>
              </div>
              
              <div className="modal-actions">
                <button className="download-btn" onClick={handleDownloadTicket}>
                  📎 Download Ticket
                </button>
                <button className="continue-btn" onClick={handleCloseModal}>
                  Continue to My Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
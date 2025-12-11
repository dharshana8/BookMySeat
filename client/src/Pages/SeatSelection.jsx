import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// FIXED: File really is seatmap.jsx (lowercase)
import SeatMap from "../Components/SeatMap.jsx";  
// OR (if you rename file):
// import SeatMap from "../Components/SeatMap.jsx";

import { useBus } from "../context/BusContext.jsx";
import { useBooking } from "../context/BookingContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

import "./css/SeatSelection.css";


export default function SeatSelection(){
  const { id } = useParams(); // bus id
  const { buses, createBooking } = useBus();
  const { current, startBooking, toggleSeat, reset } = useBooking();
  const { user } = useAuth();
  const nav = useNavigate();
  const bus = buses.find(b=>b.id === id);

  useEffect(()=> {
    if(!bus) return;
    startBooking(bus, bus.fare);
    return ()=> reset();
  }, [id]);

  if(!bus) return <div className="container card">Bus not found</div>;

  const reserved = bus.blockedSeats || [];
  const femaleOnly = bus.femaleSeats || [];

  function proceed(){
    if(!user) return nav("/login");
    if(current.selectedSeats.length===0) return alert("Select seats");
    const bk = createBooking({ busId: bus.id, seats: current.selectedSeats, user });
    nav("/payment-success", { state: { bookingId: bk.id }});
  }

  return (
    <div className="container" style={{padding:20}}>
      <div style={{display:"flex", gap:20, alignItems:"flex-start"}}>
        <div style={{flex:1}}>
          <h2>{bus.operator} • {bus.from} → {bus.to}</h2>
          <p className="small">Fare: ₹{bus.fare} • {bus.type}</p>

          <div style={{marginTop:12}}>
            <SeatMap layout={bus.type.includes("Sleeper")? "sleeper":"seater"} totalSeats={bus.totalSeats||32}
              reserved={reserved} femaleOnly={femaleOnly}
              selected={current.selectedSeats} onToggle={(n)=> toggleSeat(n)} />
          </div>
        </div>

        <aside style={{width:320}} className="card">
          <h4>Booking</h4>
          <p className="small">Selected: {current.selectedSeats.join(", ") || "None"}</p>
          <p>Total: ₹{current.selectedSeats.length * current.pricePerSeat}</p>
          <button className="btn" onClick={proceed}>Confirm & Pay</button>
        </aside>
      </div>
    </div>
  )
}

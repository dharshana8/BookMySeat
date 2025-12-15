import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_BUSES } from "../data/buses"; // keep your original seed file
const BusContext = createContext();
export const useBus = ()=> useContext(BusContext);

const LS_BUSES = "bb_buses";
const LS_BOOKINGS = "bb_bookings";

export function BusProvider({ children }){
  // Force refresh - clear cache and use latest data
  localStorage.removeItem(LS_BUSES);
  const [buses, setBuses] = useState(INITIAL_BUSES);
  const [bookings, setBookings] = useState(()=> JSON.parse(localStorage.getItem(LS_BOOKINGS)) || []);

  useEffect(()=> localStorage.setItem(LS_BUSES, JSON.stringify(buses)), [buses]);
  useEffect(()=> localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings)), [bookings]);

  function addBus(bus){ 
    const newBus = { 
      ...bus, 
      id: "BUS-"+Date.now(),
      imageUrl: bus.imageUrl || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop",
      description: bus.description || "Comfortable bus service with modern amenities for a pleasant journey."
    };
    setBuses(prev => [newBus, ...prev]);
  }
  function editBus(id, patch){ setBuses(prev => prev.map(b=>b.id===id?{...b,...patch}:b)) }
  function deleteBus(id){ setBuses(prev => prev.filter(b=>b.id!==id)) }

  function searchBuses({ from, to, date, filters={}, sortBy=null }){
    console.log("Search called with:", { from, to, date, filters, sortBy });
    console.log("All buses in storage:", buses.length);
    
    const f = from?.trim().toLowerCase();
    const t = to?.trim().toLowerCase();
    
    // Use all buses for search, not just filtered ones
    let res = buses.filter(b => {
      const fromMatch = !f || b.from.toLowerCase().includes(f);
      const toMatch = !t || b.to.toLowerCase().includes(t);
      console.log(`Bus ${b.name}: from=${b.from} (match: ${fromMatch}), to=${b.to} (match: ${toMatch})`);
      return fromMatch && toMatch;
    });
    
    console.log("After location filter:", res.length);
    
    if(date){
      const q = new Date(date).toISOString().slice(0,10);
      res = res.filter(b => {
        const busDate = new Date(b.departure).toISOString().slice(0,10);
        const dateMatch = busDate === q;
        console.log(`Bus ${b.name}: date=${busDate}, search=${q}, match=${dateMatch}`);
        return dateMatch;
      });
      console.log("After date filter:", res.length);
    }
    
    // Apply filters
    if(filters.type) res = res.filter(b => b.type === filters.type);
    if(filters.minFare) res = res.filter(b => b.fare >= parseInt(filters.minFare));
    if(filters.maxFare) res = res.filter(b => b.fare <= parseInt(filters.maxFare));
    
    // Departure time filter
    if(filters.departureTime) {
      res = res.filter(b => {
        const hour = new Date(b.departure).getHours();
        switch(filters.departureTime) {
          case 'morning': return hour >= 6 && hour < 12;
          case 'afternoon': return hour >= 12 && hour < 18;
          case 'evening': return hour >= 18 && hour < 24;
          case 'night': return hour >= 0 && hour < 6;
          default: return true;
        }
      });
    }
    
    // Sort results
    if(sortBy === "price_asc") res.sort((a,b)=>a.fare-b.fare);
    if(sortBy === "price_desc") res.sort((a,b)=>b.fare-a.fare);
    if(sortBy === "departure_asc") res.sort((a,b)=>new Date(a.departure)-new Date(b.departure));
    if(sortBy === "rating_desc") res.sort((a,b)=>b.rating-a.rating);
    
    console.log("Final search results:", res.length);
    return res;
  }

  function createBooking({ busId, seats, user, totalAmount, discount = 0 }){
    const bus = buses.find(b => b.id === busId);
    const booking = { 
      id: "BK-" + Date.now(), 
      busId, 
      seats, 
      user, 
      busDetails: {
        name: bus.name,
        from: bus.from,
        to: bus.to,
        departure: bus.departure,
        arrival: bus.arrival,
        operator: bus.operator,
        busNumber: bus.busNumber
      },
      payment: {
        totalAmount,
        discount,
        finalAmount: totalAmount - discount,
        method: "Online",
        status: "Completed"
      },
      status: "Confirmed",
      createdAt: new Date().toISOString(),
      notifications: []
    };
    setBookings(prev => [booking, ...prev]);
    // reduce available seats and add to booked seats
    setBuses(prev => prev.map(b => b.id===busId ? {
      ...b, 
      availableSeats: Math.max(0, b.availableSeats - seats.length),
      bookedSeats: [...b.bookedSeats, ...seats]
    } : b));
    return booking;
  }

  function getUserBookings(userId) {
    return bookings.filter(b => b.user.id === userId);
  }

  function addNotification(bookingId, message) {
    setBookings(prev => prev.map(b => 
      b.id === bookingId 
        ? { ...b, notifications: [...b.notifications, { message, time: new Date().toISOString() }] }
        : b
    ));
  }

  function cancelBooking(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return null;

    const travelDate = new Date(booking.busDetails.departure);
    const today = new Date();
    const timeDiff = travelDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    let refundPercentage;
    if (daysDiff > 0) {
      refundPercentage = 75; // Before travel day
    } else if (daysDiff === 0) {
      refundPercentage = 45; // On travel day
    } else {
      refundPercentage = 0; // After travel day
    }
    
    const refundAmount = Math.round((booking.payment.finalAmount * refundPercentage) / 100);
    
    // Update booking status
    setBookings(prev => prev.map(b => 
      b.id === bookingId 
        ? { 
            ...b, 
            status: "Cancelled",
            cancellation: {
              cancelledAt: new Date().toISOString(),
              refundPercentage,
              refundAmount,
              reason: "Customer cancellation"
            }
          }
        : b
    ));
    
    // Free up the seats
    setBuses(prev => prev.map(b => 
      b.id === booking.busId 
        ? {
            ...b,
            availableSeats: b.availableSeats + booking.seats.length,
            bookedSeats: b.bookedSeats.filter(seat => !booking.seats.includes(seat))
          }
        : b
    ));
    
    return { refundAmount, refundPercentage };
  }

  function clearBookingHistory() {
    setBookings([]);
    localStorage.removeItem(LS_BOOKINGS);
  }

  function refreshBusData() {
    localStorage.removeItem(LS_BUSES);
    setBuses(INITIAL_BUSES);
  }

  // Get available buses (future departures only) for display
  const getAvailableBuses = () => {
    const now = new Date();
    return buses.filter(b => new Date(b.departure) > now);
  };

  return <BusContext.Provider value={{ 
    buses: getAvailableBuses(), 
    allBuses: buses, // Keep all buses for admin and search
    bookings, 
    addBus, 
    editBus, 
    deleteBus, 
    searchBuses, 
    createBooking, 
    getUserBookings,
    addNotification,
    cancelBooking,
    clearBookingHistory,
    refreshBusData 
  }}>{children}</BusContext.Provider>;
}

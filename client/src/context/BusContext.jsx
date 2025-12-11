import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_BUSES } from "../data/buses"; // keep your original seed file
const BusContext = createContext();
export const useBus = ()=> useContext(BusContext);

const LS_BUSES = "bb_buses";
const LS_BOOKINGS = "bb_bookings";

export function BusProvider({ children }){
  const [buses, setBuses] = useState(()=> JSON.parse(localStorage.getItem(LS_BUSES)) || INITIAL_BUSES);
  const [bookings, setBookings] = useState(()=> JSON.parse(localStorage.getItem(LS_BOOKINGS)) || []);

  useEffect(()=> localStorage.setItem(LS_BUSES, JSON.stringify(buses)), [buses]);
  useEffect(()=> localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings)), [bookings]);

  function addBus(bus){ setBuses(prev => [{ ...bus, id: "BUS-"+Date.now() }, ...prev]) }
  function editBus(id, patch){ setBuses(prev => prev.map(b=>b.id===id?{...b,...patch}:b)) }
  function deleteBus(id){ setBuses(prev => prev.filter(b=>b.id!==id)) }

  function searchBuses({ from, to, date, filters={}, sortBy=null }){
    const f = from?.trim().toLowerCase();
    const t = to?.trim().toLowerCase();
    let res = buses.filter(b => (!f || b.from.toLowerCase().includes(f)) && (!t || b.to.toLowerCase().includes(t)));
    if(date){
      const q = new Date(date).toISOString().slice(0,10);
      res = res.filter(b => new Date(b.departure).toISOString().slice(0,10) === q);
    }
    // filters (type, fare range etc)
    if(filters.type) res = res.filter(b => b.type === filters.type);
    if(filters.minFare) res = res.filter(b => b.fare >= filters.minFare);
    if(filters.maxFare) res = res.filter(b => b.fare <= filters.maxFare);
    // sort
    if(sortBy === "price_asc") res.sort((a,b)=>a.fare-b.fare);
    if(sortBy === "price_desc") res.sort((a,b)=>b.fare-a.fare);
    return res;
  }

  function createBooking({ busId, seats, user }){
    const booking = { id: "BK-" + Date.now(), busId, seats, user, createdAt: new Date().toISOString() };
    setBookings(prev => [booking, ...prev]);
    // reduce seats
    setBuses(prev => prev.map(b => b.id===busId ? {...b, seats: Math.max(0, b.seats - seats.length)} : b));
    return booking;
  }

  return <BusContext.Provider value={{ buses, bookings, addBus, editBus, deleteBus, searchBuses, createBooking }}>{children}</BusContext.Provider>;
}

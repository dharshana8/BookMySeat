import React, { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';
import { useAuth } from './AuthContext';
import { INITIAL_BUSES } from '../data/buses';
const BusContext = createContext();
export const useBus = ()=> useContext(BusContext);

const LS_BOOKINGS = "bb_bookings";
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function BusProvider({ children }){
  const [buses, setBuses] = useState(INITIAL_BUSES);
  const [bookings, setBookings] = useState(()=> {
    try {
      const stored = localStorage.getItem(LS_BOOKINGS);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      localStorage.removeItem(LS_BOOKINGS);
      return [];
    }
  });
  const { user, token: authToken } = useAuth();

  useEffect(()=> localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings)), [bookings]);

  useEffect(()=>{
    async function load(){
      try{
        const res = await axios.get(`${API}/api/buses`);
        // Combine server buses with default buses
        setBuses([...INITIAL_BUSES, ...res.data]);
      }catch(err){ 
        console.error('Load buses failed', err);
        // If server fails, use default buses
        setBuses(INITIAL_BUSES);
      }
    }
    load();
  },[]);

  useEffect(()=>{
    // When admin logs in, load all bookings for admin view
    async function loadAdmin(){
      try{
        if(user?.role === 'admin'){
          const res = await axios.get(`${API}/api/buses/admin/bookings`, { headers: { Authorization: `Bearer ${authToken}` } });
          setBookings(res.data);
        }
      }catch(err){ console.error('Load admin bookings failed', err); }
    }
    loadAdmin();
  }, [user]);

  async function addBus(bus){ 
    try{
      const token = authToken;
      const res = await axios.post(`${API}/api/buses`, bus, { headers: { Authorization: `Bearer ${token}` } });
      setBuses(prev => [res.data, ...prev]);
    }catch(err){ throw err }
  }
  async function editBus(id, patch){
    const token = authToken;
    const res = await axios.put(`${API}/api/buses/${id}`, patch, { headers: { Authorization: `Bearer ${token}` } });
    setBuses(prev => prev.map(b=>b.id===id?res.data:b));
  }
  async function deleteBus(id){
    const token = authToken;
    await axios.delete(`${API}/api/buses/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    setBuses(prev => prev.filter(b=>b.id!==id));
  }

  async function searchBuses({ from, to, date, filters={}, sortBy=null }){
    // Sanitize inputs
    const sanitizeString = (str) => {
      if (typeof str !== 'string') return '';
      return str.replace(/[<>"'&]/g, '').trim().substring(0, 100);
    };
    
    from = sanitizeString(from);
    to = sanitizeString(to);
    
    // First search in default buses
    let defaultResults = INITIAL_BUSES.filter(bus => {
      let matches = true;
      
      if(from && !bus.from.toLowerCase().includes(from.toLowerCase())) matches = false;
      if(to && !bus.to.toLowerCase().includes(to.toLowerCase())) matches = false;
      if(date) {
        const searchDate = new Date(date).toDateString();
        const busDate = new Date(bus.departure).toDateString();
        if(searchDate !== busDate) matches = false;
      }
      if(filters.type && bus.type !== filters.type) matches = false;
      if(filters.minFare && bus.fare < filters.minFare) matches = false;
      if(filters.maxFare && bus.fare > filters.maxFare) matches = false;
      
      return matches;
    });

    // Then search server buses
    let serverResults = [];
    try{
      const params = {};
      if(from) params.from = from;
      if(to) params.to = to;
      if(date) params.date = date;
      if(filters.type) params.type = filters.type;
      if(filters.minFare) params.minFare = filters.minFare;
      if(filters.maxFare) params.maxFare = filters.maxFare;
      
      const res = await axios.get(`${API}/api/buses`, { params });
      serverResults = res.data;
    }catch(err){ 
      console.error('Server search failed, using default buses only', err); 
    }

    // Combine results and remove duplicates
    let allResults = [...defaultResults, ...serverResults];
    const uniqueResults = allResults.filter((bus, index, self) => 
      index === self.findIndex(b => b.id === bus.id)
    );

    // Apply sorting
    if(sortBy === "price_asc") uniqueResults.sort((a,b)=>a.fare-b.fare);
    if(sortBy === "price_desc") uniqueResults.sort((a,b)=>b.fare-a.fare);
    if(sortBy === "departure_asc") uniqueResults.sort((a,b)=>new Date(a.departure)-new Date(b.departure));
    if(sortBy === "departure_desc") uniqueResults.sort((a,b)=>new Date(b.departure)-new Date(a.departure));
    if(sortBy === "rating_desc") uniqueResults.sort((a,b)=>b.rating-a.rating);
    if(sortBy === "duration_asc") {
      uniqueResults.sort((a,b)=> {
        const durationA = new Date(a.arrival) - new Date(a.departure);
        const durationB = new Date(b.arrival) - new Date(b.departure);
        return durationA - durationB;
      });
    }

    return uniqueResults;
  }

  async function createBooking({ busId, seats, totalAmount, discount = 0 }){
    try{
      const token = authToken;
      if(!token) throw new Error('Not authenticated');
      const payment = { totalAmount, discount, finalAmount: totalAmount - discount, method: 'Online', status: 'Completed' };
      const res = await axios.post(`${API}/api/buses/${busId}/book`, { seats, payment }, { headers: { Authorization: `Bearer ${token}` } });
      setBookings(prev => [res.data, ...prev]);
      // update local buses copy
      setBuses(prev => prev.map(b => b.id === res.data.bus.id ? res.data.bus : b));
      return res.data;
    }catch(err){ throw err }
  }

  async function getUserBookings(){
    try{
      const token = authToken;
      if(!token) return [];
      const res = await axios.get(`${API}/api/buses/me/bookings`, { headers: { Authorization: `Bearer ${token}` } });
      setBookings(res.data);
      return res.data;
    }catch(err){ console.error(err); return [] }
  }

  async function getAllBookings(){
    try{
      const token = authToken;
      if(!token || user?.role !== 'admin') return [];
      const res = await axios.get(`${API}/api/buses/admin/bookings`, { headers: { Authorization: `Bearer ${token}` } });
      return res.data;
    }catch(err){ 
      console.error('getAllBookings failed', err); 
      return [];
    }
  }

  async function cancelBooking(bookingId){
    try{
      const token = authToken;
      if(!token) throw new Error('Not authenticated');
      const res = await axios.post(`${API}/api/buses/bookings/${bookingId}/cancel`, {}, { headers: { Authorization: `Bearer ${token}` } });
      // Refresh bookings
      await getUserBookings();
      return res.data;
    }catch(err){ throw err }
  }

  function addNotification(bookingId, message) {
    setBookings(prev => prev.map(b => 
      b._id === bookingId 
        ? { ...b, notifications: [...(b.notifications||[]), { message, time: new Date().toISOString() }] }
        : b
    ));
  }

  function clearBookingHistory() {
    // If admin, clear server-side bookings and buses as well
    (async () => {
      try {
        if (user?.role === 'admin' && authToken) {
          await clearAllSystemData();
          return;
        }
      } catch (err) {
        console.error('Failed to clear system data:', err);
      }
      setBookings([]);
      localStorage.removeItem(LS_BOOKINGS);
    })();
  }

  async function clearAllSystemData() {
    try{
      const token = authToken;
      if(!token) throw new Error('Not authenticated');
      const res = await axios.delete(`${API}/api/buses/all`, { headers: { Authorization: `Bearer ${token}` } });
      // clear local state
      setBuses([]);
      setBookings([]);
      localStorage.removeItem(LS_BOOKINGS);
      return res.data;
    }catch(err){ console.error('clearAllSystemData failed', err); throw err }
  }

  function refreshBusData() {
    async function load(){
      try{ const res = await axios.get(`${API}/api/buses`); setBuses(res.data) }catch(e){console.error(e)}
    }
    load();
  }

  // Get available buses (future departures only) for display
  const getAvailableBuses = () => {
    const now = new Date();
    const allBuses = [...INITIAL_BUSES, ...buses];
    const uniqueBuses = allBuses.filter((bus, index, self) => 
      index === self.findIndex(b => b.id === bus.id)
    );
    return uniqueBuses.filter(b => new Date(b.departure) > now);
  };

  return <BusContext.Provider value={{ 
    buses: getAvailableBuses(), 
    allBuses: [...INITIAL_BUSES, ...buses], 
    bookings, 
    addBus, 
    editBus, 
    deleteBus, 
    searchBuses, 
    createBooking, 
    getUserBookings,
    getAllBookings,
    cancelBooking,
    addNotification,
    clearBookingHistory,
    clearAllSystemData,
    refreshBusData 
  }}>{children}</BusContext.Provider>;
}

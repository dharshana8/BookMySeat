import React, { createContext, useContext, useState } from "react";

const BookingContext = createContext();
export const useBooking = () => useContext(BookingContext);

export function BookingProvider({ children }) {
  const [current, setCurrent] = useState({
    bus: null,
    selectedSeats: [],
    pricePerSeat: 0
  });

  function startBooking(bus, price) {
    setCurrent({
      bus,
      selectedSeats: [],
      pricePerSeat: price
    });
  }

  function toggleSeat(seat) {
    setCurrent((prev) => ({
      ...prev,
      selectedSeats: prev.selectedSeats.includes(seat)
        ? prev.selectedSeats.filter((s) => s !== seat)
        : [...prev.selectedSeats, seat],
    }));
  }

  function reset() {
    setCurrent({
      bus: null,
      selectedSeats: [],
      pricePerSeat: 0
    });
  }

  return (
    <BookingContext.Provider value={{ current, startBooking, toggleSeat, reset }}>
      {children}
    </BookingContext.Provider>
  );
}

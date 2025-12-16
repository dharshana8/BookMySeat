import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { BusProvider } from "./context/BusContext.jsx";
import { TodoProvider } from "./context/TodoContext.jsx";
import Header from "./Components/Header.jsx";
import Home from "./Pages/Home.jsx";
import Auth from "./Pages/Auth.jsx";
import SearchResults from "./Pages/SearchResults.jsx";
import SeatSelection from "./Pages/SeatSelection.jsx";
import MyAccount from "./Pages/MyAccount.jsx";
import AdminDashBoard from "./Pages/AdminDashBoard.jsx";
import AdminAddBus from "./Pages/AdminAddBus.jsx";
import AdminEditBus from "./Pages/AdminEditBus.jsx";
import AdminBookings from "./Pages/AdminBookings.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BusProvider>
        <TodoProvider>
          <BrowserRouter>
            <Header />

            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/search" element={<SearchResults />} />

              {/* Seat Selection (protected) */}
              <Route path="/bus/:id/seats" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} />

              {/* User Account (protected) */}
              <Route path="/my-account" element={<ProtectedRoute><MyAccount /></ProtectedRoute>} />

              {/* Admin Pages (protected; components check for admin role) */}
              <Route path="/admin" element={<ProtectedRoute><AdminDashBoard /></ProtectedRoute>} />
              <Route path="/admin/add" element={<ProtectedRoute><AdminAddBus /></ProtectedRoute>} />
              <Route path="/admin/edit/:id" element={<ProtectedRoute><AdminEditBus /></ProtectedRoute>} />
              <Route path="/admin/manage" element={<ProtectedRoute><AdminAddBus /></ProtectedRoute>} />
              <Route path="/admin/bookings" element={<ProtectedRoute><AdminBookings /></ProtectedRoute>} />
            </Routes>
          </BrowserRouter>
        </TodoProvider>
      </BusProvider>
    </AuthProvider>
  );
}

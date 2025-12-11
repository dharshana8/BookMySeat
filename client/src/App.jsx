import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Header from "./Components/Header.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";
import SearchResults from "./Pages/SearchResults.jsx";
import SeatSelection from "./Pages/SeatSelection.jsx";
import UserDashBoard from "./Pages/UserDashBoard.jsx";
import AdminDashBoard from "./Pages/AdminDashBoard.jsx";
import AdminAddBus from "./Pages/AdminAddBus.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/search" element={<SearchResults />} />

          {/* Seat Selection */}
          <Route path="/bus/:id/seats" element={<SeatSelection />} />

          {/* User Dashboard */}
          <Route path="/dashboard" element={<UserDashBoard />} />

          {/* Admin Pages */}
          <Route path="/admin" element={<AdminDashBoard />} />
          <Route path="/admin/add" element={<AdminAddBus />} />
          <Route path="/admin/manage" element={<AdminAddBus />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

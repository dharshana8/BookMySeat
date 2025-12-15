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

            {/* Seat Selection */}
            <Route path="/bus/:id/seats" element={<SeatSelection />} />

            {/* User Account */}
            <Route path="/my-account" element={<MyAccount />} />

            {/* Admin Pages */}
            <Route path="/admin" element={<AdminDashBoard />} />
            <Route path="/admin/add" element={<AdminAddBus />} />
            <Route path="/admin/edit/:id" element={<AdminEditBus />} />
            <Route path="/admin/manage" element={<AdminAddBus />} />
          </Routes>
          </BrowserRouter>
        </TodoProvider>
      </BusProvider>
    </AuthProvider>
  );
}

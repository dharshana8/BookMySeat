import React from "react";  
import "./css/AdminDashBoard.css";



import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="admin-options">
        <Link to="/admin/add" className="admin-btn">Add Bus</Link>
        <Link to="/admin/manage" className="admin-btn">Manage Buses</Link>
        <Link to="/admin/bookings" className="admin-btn">View Bookings</Link>
      </div>
    </div>
  );
}

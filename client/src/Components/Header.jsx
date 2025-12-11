import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./css/Header.css";
import { useAuth } from "../context/AuthContext";

export default function Header(){
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="container header-row">
        <div className="logo">
          <Link to="/">
            <img src="/src/assets/bookMySeat.png" alt="BusGo" className="logo-img" />
          </Link>
        </div>
        <nav className={`main-nav ${open ? 'open' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
          {user ? (<>
            <Link to="/dashboard">Dashboard</Link>
            <button className="btn small" onClick={()=>{ logout(); }}>Logout</button>
          </>) : (<>
            <Link to="/login">Login</Link>
            <Link className="btn" to="/signup">Signup</Link>
          </>)}
        </nav>

        <button className="hamburger hide-md" onClick={()=>setOpen(o=>!o)} aria-label="menu">
          ☰
        </button>
      </div>
    </header>
  );
}

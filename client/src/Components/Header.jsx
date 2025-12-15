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
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/search" onClick={() => setOpen(false)}>Search</Link>
          {user?.role === "admin" && <Link to="/admin" onClick={() => setOpen(false)}>Admin Panel</Link>}
          {user ? (<>
            <Link to="/my-account" onClick={() => setOpen(false)}>My Account</Link>
            <button className="btn small" onClick={()=>{ logout(); setOpen(false); }}>Logout</button>
          </>) : (<>
            <Link to="/login" onClick={() => setOpen(false)}>Login / Sign Up</Link>
          </>)}
        </nav>

        <div className="hamburger-menu">
          <button className="hamburger hide-md" onClick={()=>setOpen(o=>!o)} aria-label="menu">
            ☰
          </button>
          {open && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <h4>Quick Actions</h4>
              </div>
              <div className="dropdown-item" onClick={() => {navigate('/'); setOpen(false);}}>
                🏠 Home
              </div>
              <div className="dropdown-item" onClick={() => {navigate('/search'); setOpen(false);}}>
                🔍 Search Buses
              </div>
              {user && (
                <div className="dropdown-item" onClick={() => {navigate('/my-account'); setOpen(false);}}>
                  👤 My Account
                </div>
              )}
              {user?.role === "admin" && (
                <div className="dropdown-item" onClick={() => {navigate('/admin'); setOpen(false);}}>
                  ⚙️ Admin Panel
                </div>
              )}
              <div className="dropdown-divider"></div>
              <div className="dropdown-item" onClick={() => {window.open('tel:+911234567890'); setOpen(false);}}>
                📞 Call Support
              </div>
              <div className="dropdown-item" onClick={() => {window.open('mailto:support@bookmyseat.com'); setOpen(false);}}>
                ✉️ Email Support
              </div>
              <div className="dropdown-item" onClick={() => {alert('BookMySeat v1.0 - Your trusted travel partner'); setOpen(false);}}>
                ℹ️ About
              </div>
              {user ? (
                <div className="dropdown-item logout" onClick={() => {logout(); setOpen(false);}}>
                  🚪 Logout
                </div>
              ) : (
                <div className="dropdown-item" onClick={() => {navigate('/login'); setOpen(false);}}>
                  🔑 Login
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

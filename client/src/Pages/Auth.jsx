import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./css/Auth.css";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    setError("");

    if (isLogin) {
      // Login
      if (!form.email || !form.password) {
        setError("Please fill all fields.");
        return;
      }
      try {
        login(form);
        navigate("/my-account");
      } catch (err) {
        setError(err.message);
      }
    } else {
      // Signup
      if (!form.name || !form.email || !form.password) {
        setError("All fields are required.");
        return;
      }
      if (form.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      try {
        signup(form);
        navigate("/my-account");
      } catch (err) {
        setError(err.message);
      }
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-tabs">
          <button 
            className={isLogin ? "tab active" : "tab"}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={isLogin ? "tab" : "tab active"}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <div className="auth-content">
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <p>{isLogin ? "Login to manage your bookings" : "Join us for easy bus booking"}</p>

          <form className="auth-form" onSubmit={submit}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                />
              </div>
            )}

            <div className="form-group">
              <label>Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button className="auth-btn" type="submit">
              {isLogin ? "Login" : "Create Account"}
            </button>
          </form>


        </div>
      </div>
    </div>
  );
}
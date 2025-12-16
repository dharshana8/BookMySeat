import React, { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';
const AuthContext = createContext();
export const useAuth = ()=> useContext(AuthContext);

const LS_KEY = "bb_auth_user";

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function AuthProvider({ children }){
  const [auth, setAuth] = useState(()=> {
    try { 
      const stored = localStorage.getItem(LS_KEY);
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      // Validate structure
      if (parsed && typeof parsed === 'object' && parsed.user && parsed.token) {
        return parsed;
      }
      return null;
    } catch { 
      localStorage.removeItem(LS_KEY);
      return null;
    }
  });

  useEffect(() => { localStorage.setItem(LS_KEY, JSON.stringify(auth)) }, [auth]);

  async function signup({ name, email, password }){
    // Input validation
    if (!name || !email || !password) throw new Error('All fields are required');
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
      throw new Error('Invalid input types');
    }
    if (password.length < 6) throw new Error('Password must be at least 6 characters');
    
    const res = await axios.post(`${API}/api/auth/signup`, { name, email, password });
    localStorage.setItem(LS_KEY, JSON.stringify({ user: res.data.user, token: res.data.token }));
    setAuth({ user: res.data.user, token: res.data.token });
  }

  async function login({ email, password }){
    // Input validation
    if (!email || !password) throw new Error('Email and password are required');
    if (typeof email !== 'string' || typeof password !== 'string') {
      throw new Error('Invalid input types');
    }
    
    const res = await axios.post(`${API}/api/auth/login`, { email, password });
    localStorage.setItem(LS_KEY, JSON.stringify({ user: res.data.user, token: res.data.token }));
    setAuth({ user: res.data.user, token: res.data.token });
  }

  function logout(){
    localStorage.removeItem(LS_KEY);
    setAuth(null);
  }

  async function updateProfile(patch){
    // not implemented server-side yet - optimistic local update
    setAuth(prev => ({ ...prev, user: { ...prev.user, ...patch } }));
  }

  return <AuthContext.Provider value={{ user: auth?.user || null, token: auth?.token || null, signup, login, logout, updateProfile }}>{children}</AuthContext.Provider>;
}

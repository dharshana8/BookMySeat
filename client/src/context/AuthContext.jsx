import React, { createContext, useContext, useEffect, useState } from "react";
const AuthContext = createContext();
export const useAuth = ()=> useContext(AuthContext);

const LS_KEY = "bb_auth_user";
const LS_USERS = "bb_users";

export function AuthProvider({ children }){
  const [user, setUser] = useState(()=> {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || null } catch { return null }
  });

  useEffect(() => { localStorage.setItem(LS_KEY, JSON.stringify(user)) }, [user]);

  useEffect(()=> {
    // Ensure admin and demo user accounts exist
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    const adminExists = users.find(u => u.email === "admin@bookmyseat.com" && u.role === "admin");
    const demoUserExists = users.find(u => u.email === "user@demo.com" && u.role === "user");
    
    let updatedUsers = [...users];
    
    if (!adminExists) {
      // Remove any existing admin accounts with different credentials
      updatedUsers = updatedUsers.filter(u => u.role !== "admin");
      // Add fresh admin account
      const adminUser = { id:999, name:"System Admin", email:"admin@bookmyseat.com", password:"admin123", role:"admin" };
      updatedUsers.push(adminUser);
    }
    
    if (!demoUserExists) {
      // Add demo user account
      const demoUser = { id:998, name:"Demo User", email:"user@demo.com", password:"user123", role:"user" };
      updatedUsers.push(demoUser);
    }
    
    localStorage.setItem(LS_USERS, JSON.stringify(updatedUsers));
    console.log("Accounts ready:");
    console.log("Admin: admin@bookmyseat.com / admin123");
    console.log("Demo User: user@demo.com / user123");
  }, []);

  function signup({ name, email, password }){
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    const cleanEmail = email.trim().toLowerCase();
    if(users.find(u=>u.email.toLowerCase()===cleanEmail)) throw new Error("Email exists");
    const newU = { id:Date.now(), name, email: cleanEmail, password, role:"user" };
    users.push(newU);
    localStorage.setItem(LS_USERS, JSON.stringify(users));
    setUser({ id:newU.id, name:newU.name, email:newU.email, role:newU.role });
  }

  function login({ email, password }){
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    console.log("All users in storage:", users);
    console.log("Login attempt - Email:", email, "Password:", password);
    const cleanEmail = email.trim().toLowerCase();
    const found = users.find(u => u.email.toLowerCase() === cleanEmail && u.password === password);
    console.log("Found user:", found);
    if(!found) throw new Error("Invalid credentials");
    setUser({ id:found.id, name:found.name, email:found.email, role:found.role });
  }

  function logout(){ setUser(null) }

  function updateProfile(patch){
    // patch e.g. { name, email, password }
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    const me = users.find(u=>u.id === user.id);
    if(!me) return;
    Object.assign(me, patch);
    localStorage.setItem(LS_USERS, JSON.stringify(users));
    setUser(prev => ({ ...prev, ...patch }));
  }

  return <AuthContext.Provider value={{ user, signup, login, logout, updateProfile }}>{children}</AuthContext.Provider>;
}

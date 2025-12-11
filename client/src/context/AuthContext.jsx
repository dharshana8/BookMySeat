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
    // ensure admin exists
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    if(!users.find(u=>u.role==="admin")){
      users.push({ id:1, name:"Admin", email:"admin@bb.com", password:"admin123", role:"admin" });
      localStorage.setItem(LS_USERS, JSON.stringify(users));
    }
  }, []);

  function signup({ name, email, password }){
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    if(users.find(u=>u.email===email)) throw new Error("Email exists");
    const newU = { id:Date.now(), name, email, password, role:"user" };
    users.push(newU);
    localStorage.setItem(LS_USERS, JSON.stringify(users));
    // auto-login after signup
    setUser({ id:newU.id, name:newU.name, email:newU.email, role:newU.role });
  }

  function login({ email, password }){
    const users = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    const found = users.find(u => u.email===email && u.password===password);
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

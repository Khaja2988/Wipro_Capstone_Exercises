import React, { createContext, useContext, useState } from 'react';

// Exercise 3 & 4: User Authentication Context API
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('day20_auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  function login(name, role = 'STUDENT') {
    const profile = {
      name: name?.trim() || 'Student User',
      role,
      loggedInAt: new Date().toLocaleTimeString()
    };
    setUser(profile);
    localStorage.setItem('day20_auth_user', JSON.stringify(profile));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('day20_auth_user');
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

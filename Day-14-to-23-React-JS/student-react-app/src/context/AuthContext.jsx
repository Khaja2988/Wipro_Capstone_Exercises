import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('react_lab_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  function login(name, role = 'STUDENT') {
    const profile = { name: name || 'Student User', role };
    setUser(profile);
    localStorage.setItem('react_lab_user', JSON.stringify(profile));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('react_lab_user');
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

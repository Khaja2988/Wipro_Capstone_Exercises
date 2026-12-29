import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [name, setName] = useState('Shaik Khajavali');
  const [role, setRole] = useState('STUDENT');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  function handleLogin(selectedRole) {
    login(name, selectedRole);
    navigate(redirectTo, { replace: true });
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleLogin(role);
  }

  return (
    <div className="card login-card">
      <h2>Sign In</h2>
      <p className="muted" style={{ marginBottom: 14 }}>
        {location.state?.from
          ? <>Please sign in to access protected route <code>{location.state.from}</code>.</>
          : 'Authenticate with AuthContext to unlock the Student Dashboard.'}
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-name">Name</label>
        <input id="login-name" value={name} onChange={(e) => setName(e.target.value)} required />

        <label htmlFor="login-role" style={{ marginTop: 10 }}>Role</label>
        <select id="login-role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="STUDENT">STUDENT</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <div className="btn-row" style={{ marginTop: 14 }}>
          <button className="btn" type="submit">Sign In ({role})</button>
          <button className="btn secondary sm" type="button" onClick={() => handleLogin('STUDENT')}>Quick Student</button>
          <button className="btn secondary sm" type="button" onClick={() => handleLogin('ADMIN')}>Quick Admin</button>
        </div>
      </form>
    </div>
  );
}

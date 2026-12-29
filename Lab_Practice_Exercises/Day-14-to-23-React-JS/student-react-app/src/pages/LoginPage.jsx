import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [name, setName] = useState('Shaik Khajavali');
  const [role, setRole] = useState('STUDENT');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    login(name, role);
    navigate('/dashboard');
  }

  function handleQuickLogin(selectedRole) {
    setRole(selectedRole);
    login(name, selectedRole);
    navigate('/dashboard');
  }

  return (
    <div className="card" style={{ maxWidth: 420, margin: '40px auto' }}>
      <h2>Context API Login</h2>
      <p className="muted" style={{ marginBottom: 14 }}>Sign in to unlock the protected <code>/dashboard</code> route.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} required /></div>
        <div className="form-group"><label>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="STUDENT">STUDENT</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>
        <div className="row">
          <button className="btn" type="submit">Sign In ({role})</button>
          <button className="btn secondary sm" type="button" onClick={() => handleQuickLogin('STUDENT')}>Quick Student</button>
          <button className="btn secondary sm" type="button" onClick={() => handleQuickLogin('ADMIN')}>Quick Admin</button>
        </div>
      </form>
    </div>
  );
}

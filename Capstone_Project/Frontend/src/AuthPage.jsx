import React, { useState } from 'react';
import { apiRequest, saveAuth } from './api';

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'EMPLOYEE' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.email.includes('@')) return setError('Please enter a valid email address.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (mode === 'register' && !form.name.trim()) return setError('Name is required.');

    setLoading(true);
    try {
      const path = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login'
        ? { email: form.email, password: form.password }
        : form;
      const data = await apiRequest(path, { method: 'POST', body: JSON.stringify(payload) });
      saveAuth(data);
      onLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(role) {
    setMode('login');
    setError('');
    setForm(role === 'ADMIN'
      ? { ...form, email: 'admin@ims.com', password: 'admin123' }
      : { ...form, email: 'employee@ims.com', password: 'emp123' });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-row">
          <div className="brand-icon">SS</div>
          <h1>SmartStock IMS</h1>
        </div>
        <p className="auth-sub">Smart Inventory &amp; Warehouse Management System</p>

        {error && <div className="banner error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="EMPLOYEE">EMPLOYEE</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
            </>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" required />
          </div>
          <button className="btn full" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13 }}>
          {mode === 'login' ? (
            <>New user? <button type="button" className="btn sm secondary" onClick={() => setMode('register')}>Register</button></>
          ) : (
            <>Already registered? <button type="button" className="btn sm secondary" onClick={() => setMode('login')}>Sign In</button></>
          )}
        </div>

        <div className="demo-box">
          <strong>Quick demo accounts:</strong>
          <div className="demo-btns">
            <button type="button" className="btn sm secondary" onClick={() => fillDemo('ADMIN')}>Fill Admin</button>
            <button type="button" className="btn sm secondary" onClick={() => fillDemo('EMPLOYEE')}>Fill Employee</button>
          </div>
        </div>
      </div>
    </div>
  );
}

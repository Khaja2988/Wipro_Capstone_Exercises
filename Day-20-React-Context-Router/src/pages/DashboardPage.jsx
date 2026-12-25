import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  return (
    <>
      <section className="hero">
        <h1>Protected Student Dashboard</h1>
        <p>Welcome, <strong>{user.name}</strong> · Role: <strong>{user.role}</strong> · Logged in at {user.loggedInAt}</p>
      </section>
      <div className="grid">
        <div className="card"><p className="muted">Enrolled Courses</p><h2>4</h2></div>
        <div className="card"><p className="muted">Attendance</p><h2>92%</h2></div>
        <div className="card"><p className="muted">Average Score</p><h2>86.4</h2></div>
        <div className="card"><p className="muted">Access Level</p><h2>{user.role}</h2></div>
      </div>
      {user.role === 'ADMIN' && (
        <div className="card">
          <h3>Admin Panel</h3>
          <p className="muted">Visible because your AuthContext role is <strong>ADMIN</strong>. You can manage students, courses, and reports.</p>
        </div>
      )}
    </>
  );
}

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { INITIAL_STUDENTS, COURSES } from '../data/mockData';

export default function DashboardPage() {
  const { user } = useAuth();
  const avg = (INITIAL_STUDENTS.reduce((a, s) => a + s.marks, 0) / INITIAL_STUDENTS.length).toFixed(1);
  return (
    <>
      <div className="hero">
        <h1>Protected Student Dashboard</h1>
        <p>Signed in as <strong>{user.name}</strong> ({user.role}) via Context API &amp; ProtectedRoute.</p>
      </div>
      <div className="grid">
        <div className="card"><p className="muted">Total Students</p><h2>{INITIAL_STUDENTS.length}</h2></div>
        <div className="card"><p className="muted">Active Courses</p><h2>{COURSES.length}</h2></div>
        <div className="card"><p className="muted">Average Marks</p><h2>{avg}%</h2></div>
      </div>
    </>
  );
}

import React from 'react';

export default function AboutPage() {
  return (
    <div className="card">
      <h2>About This Application</h2>
      <p style={{ marginTop: 10 }}>
        Built for <strong>Day 20 — Context API and React Router</strong> (Page 10 of the Wipro TalentNext Lab Exercises):
      </p>
      <ul style={{ paddingLeft: 20, marginTop: 10, lineHeight: 1.9 }}>
        <li><strong>Ex 1:</strong> Home, Student, Courses, and About pages.</li>
        <li><strong>Ex 2:</strong> Client-side navigation with <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and <code>NavLink</code>.</li>
        <li><strong>Ex 3:</strong> Global state sharing via Context API (<code>ThemeContext</code> + <code>AuthContext</code>).</li>
        <li><strong>Ex 4:</strong> User authentication context managing login, logout, and persistent session.</li>
        <li><strong>Ex 5:</strong> Protected route guard (<code>ProtectedRoute.jsx</code>) securing <code>/dashboard</code>.</li>
      </ul>
    </div>
  );
}

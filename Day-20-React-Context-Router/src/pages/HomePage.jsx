import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();
  return (
    <>
      <section className="hero">
        <h1>Day 20 — Context API &amp; React Router</h1>
        <p>Client-side navigation, global Auth &amp; Theme contexts, and protected routes for the Student Dashboard.</p>
        <div className="btn-row" style={{ marginTop: 14 }}>
          <Link to="/students" className="btn light">View Students</Link>
          <Link to="/courses" className="btn light-outline">Browse Courses</Link>
          <Link to="/dashboard" className="btn light-outline">Open Dashboard (Protected)</Link>
        </div>
      </section>
      <div className="grid">
        <div className="card">
          <h3>Auth Status (Context API)</h3>
          <p className="muted">
            {isAuthenticated
              ? <>Signed in as <strong>{user.name}</strong> ({user.role}) since {user.loggedInAt}.</>
              : 'Not signed in. Visiting /dashboard redirects to /login.'}
          </p>
        </div>
        <div className="card">
          <h3>Pages Included</h3>
          <p className="muted">Home · Student · Courses · About · Login · Dashboard (Protected)</p>
        </div>
        <div className="card">
          <h3>Global Theme Context</h3>
          <p className="muted">Click Light / Dark in the top navbar to switch themes globally without prop drilling.</p>
        </div>
      </div>
    </>
  );
}

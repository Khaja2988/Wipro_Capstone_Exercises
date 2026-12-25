import React from 'react';

export default function Welcome({ studentName = 'Shaik Khajavali', department = 'CS&IT', batch = 'Wipro TalentNext 2026' }) {
  return (
    <div className="hero">
      <h1>Welcome, {studentName}!</h1>
      <p>{department} · {batch} — Student Management System built with React JS, Vite, Context API, React Router &amp; Spring Boot REST APIs.</p>
    </div>
  );
}

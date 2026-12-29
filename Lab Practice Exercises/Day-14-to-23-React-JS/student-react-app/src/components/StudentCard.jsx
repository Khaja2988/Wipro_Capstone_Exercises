import React from 'react';
import { Link } from 'react-router-dom';

// Reusable StudentCard using props (Student ID, Name, Department, Marks)
export default function StudentCard({ studentId, studentName, department, marks, email }) {
  const passed = Number(marks) >= 40;
  return (
    <div className="student-card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="badge">ID #{studentId}</span>
        <span className={`badge ${passed ? 'pass' : 'fail'}`}>{passed ? 'PASS' : 'FAIL'}</span>
      </div>
      <h3 style={{ marginTop: 4 }}>{studentName}</h3>
      <p className="muted">Department: <strong>{department}</strong></p>
      {email && <p className="muted">{email}</p>}
      <p>Marks: <strong>{marks}</strong> / 100</p>
      <Link to={`/students/${studentId}`} className="btn sm secondary" style={{ marginTop: 6, width: 'fit-content' }}>
        View Details
      </Link>
    </div>
  );
}

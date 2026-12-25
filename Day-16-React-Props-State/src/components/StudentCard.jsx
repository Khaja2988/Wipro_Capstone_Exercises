import React from 'react';

// Exercise 1: StudentCard receiving Student ID, Name, Department, and Marks as props
export default function StudentCard({ studentId, studentName, department, marks }) {
  const passed = Number(marks) >= 40;
  return (
    <div className="student-card">
      <div className="row">
        <span className="badge">ID #{studentId}</span>
        <span className={`badge ${passed ? 'pass' : 'fail'}`}>{passed ? 'PASS' : 'FAIL'}</span>
      </div>
      <h3>{studentName}</h3>
      <p className="muted">Department: <strong>{department}</strong></p>
      <p>Marks: <strong>{marks}</strong> / 100</p>
    </div>
  );
}

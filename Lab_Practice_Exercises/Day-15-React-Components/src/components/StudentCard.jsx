import React from 'react';

// Exercise 3: Reusable StudentCard component
export default function StudentCard({ student, isSelected, onSelect }) {
  const passed = student.marks >= 40;
  return (
    <div
      className={`card student-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(student)}
    >
      <div className="row">
        <span className="badge">ID #{student.studentId}</span>
        <span className={`badge ${passed ? 'pass' : 'fail'}`}>{passed ? 'PASS' : 'FAIL'}</span>
      </div>
      <h3>{student.studentName}</h3>
      <p className="muted">Department: <strong>{student.department}</strong></p>
      <p>Marks: <strong>{student.marks}</strong> / 100</p>
    </div>
  );
}

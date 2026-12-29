import React from 'react';

// Exercise 1: StudentDetails component
export default function StudentDetails({ student }) {
  if (!student) {
    return (
      <section className="card">
        <h2>Student Details</h2>
        <p className="muted">Click any student card above to inspect their full details.</p>
      </section>
    );
  }
  return (
    <section className="card details-card">
      <h2>Student Details — {student.studentName}</h2>
      <table>
        <tbody>
          <tr><th>Student ID</th><td>{student.studentId}</td></tr>
          <tr><th>Name</th><td>{student.studentName}</td></tr>
          <tr><th>Department</th><td>{student.department}</td></tr>
          <tr><th>Email</th><td>{student.email}</td></tr>
          <tr><th>Marks</th><td>{student.marks} / 100</td></tr>
          <tr><th>Status</th><td><span className={`badge ${student.marks >= 40 ? 'pass' : 'fail'}`}>{student.marks >= 40 ? 'PASS' : 'FAIL'}</span></td></tr>
        </tbody>
      </table>
    </section>
  );
}

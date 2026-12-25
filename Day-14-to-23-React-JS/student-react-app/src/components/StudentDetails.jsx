import React from 'react';

export default function StudentDetails({ student }) {
  if (!student) return <p className="muted">Select a student to view details.</p>;
  return (
    <div className="card">
      <h3>{student.studentName}</h3>
      <table>
        <tbody>
          <tr><th>Student ID</th><td>{student.studentId}</td></tr>
          <tr><th>Department</th><td>{student.department}</td></tr>
          <tr><th>Email</th><td>{student.email || '-'}</td></tr>
          <tr><th>Marks</th><td>{student.marks} / 100</td></tr>
          <tr><th>Result</th><td><span className={`badge ${student.marks >= 40 ? 'pass' : 'fail'}`}>{student.marks >= 40 ? 'PASS' : 'FAIL'}</span></td></tr>
        </tbody>
      </table>
    </div>
  );
}

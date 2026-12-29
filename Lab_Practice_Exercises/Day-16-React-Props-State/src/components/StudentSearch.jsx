import React, { useState } from 'react';
import StudentCard from './StudentCard';

const STUDENTS = [
  { studentId: 101, studentName: 'Asha', department: 'CSE', marks: 88 },
  { studentId: 102, studentName: 'Rahul', department: 'ECE', marks: 74 },
  { studentId: 103, studentName: 'Kiran', department: 'CSE', marks: 95 },
  { studentId: 104, studentName: 'Meera', department: 'IT', marks: 36 },
  { studentId: 105, studentName: 'Vikram', department: 'MECH', marks: 68 }
];

// Exercise 1 & 4: Student Search using state + StudentCard via props
export default function StudentSearch() {
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('ALL');

  const filtered = STUDENTS.filter((s) => {
    const matchText = s.studentName.toLowerCase().includes(query.toLowerCase())
      || String(s.studentId).includes(query);
    const matchDept = dept === 'ALL' || s.department === dept;
    return matchText && matchDept;
  });

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 14 }}>
        <h2>Student Search &amp; Props Cards ({filtered.length})</h2>
      </div>
      <div className="search-row">
        <input
          placeholder="Search by student name or ID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="MECH">MECH</option>
        </select>
      </div>
      {filtered.length === 0 ? (
        <p className="muted">No matching students found.</p>
      ) : (
        <div className="grid">
          {filtered.map((s) => (
            <StudentCard
              key={s.studentId}
              studentId={s.studentId}
              studentName={s.studentName}
              department={s.department}
              marks={s.marks}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import React from 'react';

const STUDENTS = [
  { id: 1, name: 'Asha', department: 'CSE', email: 'asha@example.com', marks: 88 },
  { id: 2, name: 'Rahul', department: 'ECE', email: 'rahul@example.com', marks: 74 },
  { id: 3, name: 'Kiran', department: 'CSE', email: 'kiran@example.com', marks: 95 },
  { id: 4, name: 'Meera', department: 'IT', email: 'meera@example.com', marks: 82 },
  { id: 5, name: 'Vikram', department: 'MECH', email: 'vikram@example.com', marks: 68 }
];

export default function StudentPage() {
  return (
    <div className="card">
      <h2>Students Directory</h2>
      <p className="muted" style={{ marginBottom: 14 }}>Public route rendered via React Router (<code>/students</code>).</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th></tr>
          </thead>
          <tbody>
            {STUDENTS.map((s) => (
              <tr key={s.id}>
                <td>#{s.id}</td>
                <td><strong>{s.name}</strong></td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td><span className="badge">{s.marks}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

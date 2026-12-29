import React from 'react';

// Normal StudentList component (later wrapped with withLogger)
export default function StudentList({ students = [] }) {
  return (
    <div className="card">
      <h3>Student List ({students.length})</h3>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>#{s.id}</td>
              <td><strong>{s.name}</strong></td>
              <td>{s.department}</td>
              <td><span className="badge">{s.marks}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

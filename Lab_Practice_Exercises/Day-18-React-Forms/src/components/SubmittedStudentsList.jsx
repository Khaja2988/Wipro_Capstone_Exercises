import React from 'react';

// Exercise 5: Display submitted student details
export default function SubmittedStudentsList({ students, onDelete }) {
  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 12 }}>
        <h2>Submitted Student Details ({students.length})</h2>
      </div>
      {students.length === 0 ? (
        <p className="muted">No students submitted yet. Fill either form above and click submit.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Gender</th>
                <th>Form Mode</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.rollNumber}</strong></td>
                  <td>{s.studentName}</td>
                  <td>{s.email}</td>
                  <td>{s.department}</td>
                  <td>{s.gender}</td>
                  <td>
                    <span className={`badge ${s.mode === 'Controlled' ? 'controlled' : 'uncontrolled'}`}>
                      {s.mode}
                    </span>
                  </td>
                  <td className="muted">{s.submittedAt}</td>
                  <td>
                    <button className="btn sm danger" onClick={() => onDelete(s.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

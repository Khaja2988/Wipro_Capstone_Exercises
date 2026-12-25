import React from 'react';

// Normal CourseList component (later wrapped with withLogger)
export default function CourseList({ courses = [] }) {
  return (
    <div className="card">
      <h3>Course List ({courses.length})</h3>
      <table>
        <thead>
          <tr><th>ID</th><th>Course Name</th><th>Credits</th><th>Instructor</th></tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>#{c.id}</td>
              <td><strong>{c.name}</strong></td>
              <td>{c.credits}</td>
              <td className="muted">{c.instructor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

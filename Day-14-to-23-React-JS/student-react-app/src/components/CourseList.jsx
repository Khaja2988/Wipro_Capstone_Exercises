import React from 'react';

export function CourseList({ courses = [] }) {
  return (
    <div className="grid">
      {courses.map((c) => (
        <div className="card" key={c.id}>
          <span className="badge">{c.credits} Credits</span>
          <h3 style={{ marginTop: 8 }}>{c.name}</h3>
          <p className="muted">Instructor: {c.instructor}</p>
        </div>
      ))}
    </div>
  );
}

export default CourseList;

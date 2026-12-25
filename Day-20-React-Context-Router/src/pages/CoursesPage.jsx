import React from 'react';

const COURSES = [
  { id: 1, name: 'Spring Boot & REST APIs', credits: 4, duration: '4 Weeks' },
  { id: 2, name: 'Microservices & Spring Cloud', credits: 4, duration: '3 Weeks' },
  { id: 3, name: 'React JS & Context API', credits: 3, duration: '3 Weeks' },
  { id: 4, name: 'MySQL & Spring Data JPA', credits: 3, duration: '2 Weeks' }
];

export default function CoursesPage() {
  return (
    <>
      <h2 style={{ marginBottom: 14 }}>Courses Catalog</h2>
      <div className="grid">
        {COURSES.map((c) => (
          <div className="card" key={c.id}>
            <span className="badge">{c.credits} Credits</span>
            <h3 style={{ marginTop: 10 }}>{c.name}</h3>
            <p className="muted">Duration: {c.duration}</p>
          </div>
        ))}
      </div>
    </>
  );
}

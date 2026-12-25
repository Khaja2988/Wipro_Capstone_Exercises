import React, { useState } from 'react';
import ControlledRegistrationForm from './components/ControlledRegistrationForm';
import UncontrolledRegistrationForm from './components/UncontrolledRegistrationForm';
import SubmittedStudentsList from './components/SubmittedStudentsList';

export default function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      studentName: 'Asha Rao',
      rollNumber: 'CS202601',
      email: 'asha@example.com',
      department: 'CSE',
      gender: 'Female',
      mode: 'Controlled',
      submittedAt: 'Pre-loaded'
    }
  ]);

  function handleRegister(student) {
    setStudents((prev) => [{ ...student, id: Date.now() }, ...prev]);
  }

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Day 18 — Composable Components &amp; Form Handling</h1>
        <p>Reusable Student Registration Form · Controlled vs Uncontrolled · Validation · Submitted Details</p>
      </header>
      <main className="container">
        <div className="two-col">
          <ControlledRegistrationForm onRegister={handleRegister} />
          <UncontrolledRegistrationForm onRegister={handleRegister} />
        </div>
        <SubmittedStudentsList students={students} onDelete={handleDelete} />
      </main>
    </div>
  );
}

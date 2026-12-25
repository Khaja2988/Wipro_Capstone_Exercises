import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StudentList from './components/StudentList';
import StudentDetails from './components/StudentDetails';

// Exercise 4: 5 student records rendered using component composition
const STUDENTS = [
  { studentId: 1, studentName: 'Asha', department: 'CSE', email: 'asha@example.com', marks: 88 },
  { studentId: 2, studentName: 'Rahul', department: 'ECE', email: 'rahul@example.com', marks: 74 },
  { studentId: 3, studentName: 'Kiran', department: 'CSE', email: 'kiran@example.com', marks: 95 },
  { studentId: 4, studentName: 'Meera', department: 'IT', email: 'meera@example.com', marks: 82 },
  { studentId: 5, studentName: 'Vikram', department: 'MECH', email: 'vikram@example.com', marks: 68 }
];

// Exercise 2: Display Header, StudentList, StudentDetails, and Footer inside App.jsx
export default function App() {
  const [selected, setSelected] = useState(STUDENTS[0]);

  return (
    <div className="page">
      <Header />
      <main className="container">
        <StudentList
          students={STUDENTS}
          selectedId={selected?.studentId}
          onSelect={setSelected}
        />
        <StudentDetails student={selected} />
      </main>
      <Footer />
    </div>
  );
}

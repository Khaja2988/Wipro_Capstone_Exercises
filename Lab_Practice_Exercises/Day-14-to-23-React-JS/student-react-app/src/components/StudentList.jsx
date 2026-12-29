import React from 'react';
import StudentCard from './StudentCard';

export function StudentList({ students = [] }) {
  if (students.length === 0) {
    return <p className="muted">No matching students found.</p>;
  }
  return (
    <div className="grid">
      {students.map((s) => (
        <StudentCard
          key={s.studentId}
          studentId={s.studentId}
          studentName={s.studentName}
          department={s.department}
          marks={s.marks}
          email={s.email}
        />
      ))}
    </div>
  );
}

export default StudentList;

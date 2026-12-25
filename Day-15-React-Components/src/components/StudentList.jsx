import React from 'react';
import StudentCard from './StudentCard';

// Exercise 1 & 4: StudentList composing 5 reusable StudentCard components
export default function StudentList({ students, selectedId, onSelect }) {
  return (
    <section>
      <h2 className="section-title">Student List ({students.length} Records)</h2>
      <div className="grid">
        {students.map((s) => (
          <StudentCard
            key={s.studentId}
            student={s}
            isSelected={s.studentId === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

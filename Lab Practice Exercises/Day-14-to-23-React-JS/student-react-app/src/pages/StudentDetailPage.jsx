import React from 'react';
import { Link, useParams } from 'react-router-dom';
import StudentDetails from '../components/StudentDetails';
import { INITIAL_STUDENTS } from '../data/mockData';

export default function StudentDetailPage() {
  const { id } = useParams();
  const student = INITIAL_STUDENTS.find((s) => String(s.studentId) === String(id));
  return (
    <div style={{ marginBottom: 20 }}>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
        <h3>Dynamic Route: <code>/students/{id}</code></h3>
        <Link to="/students" className="btn sm secondary">Back to List</Link>
      </div>
      <StudentDetails student={student} />
    </div>
  );
}

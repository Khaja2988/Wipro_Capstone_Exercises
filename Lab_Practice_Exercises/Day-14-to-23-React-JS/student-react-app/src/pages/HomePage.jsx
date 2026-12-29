import React from 'react';
import Welcome from '../components/Welcome';
import StudentList from '../components/StudentList';
import withLogger from '../components/withLogger';
import { INITIAL_STUDENTS } from '../data/mockData';

const LoggedStudentList = withLogger(StudentList, 'StudentList');

export default function HomePage() {
  return (
    <>
      <Welcome />
      <h2 style={{ marginBottom: 12 }}>Featured Students (5 Records via Component Composition)</h2>
      <LoggedStudentList students={INITIAL_STUDENTS} />
    </>
  );
}

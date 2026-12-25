import React from 'react';
import CourseList from '../components/CourseList';
import withLogger from '../components/withLogger';
import { COURSES } from '../data/mockData';

const LoggedCourseList = withLogger(CourseList, 'CourseList');

export default function CoursesPage() {
  return (
    <>
      <h2 style={{ marginBottom: 12 }}>Courses (Wrapped with <code>withLogger</code> HOC)</h2>
      <LoggedCourseList courses={COURSES} />
    </>
  );
}

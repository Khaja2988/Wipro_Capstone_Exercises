import React, { useCallback, useState } from 'react';
import withLogger from './hoc/withLogger';
import StudentList from './components/StudentList';
import CourseList from './components/CourseList';
import DataCounter from './components/DataCounter';
import PatternComparison from './components/PatternComparison';

const STUDENTS = [
  { id: 1, name: 'Asha', department: 'CSE', marks: 88 },
  { id: 2, name: 'Rahul', department: 'ECE', marks: 74 },
  { id: 3, name: 'Kiran', department: 'CSE', marks: 95 },
  { id: 4, name: 'Meera', department: 'IT', marks: 82 }
];

const COURSES = [
  { id: 1, name: 'Spring Boot & REST', credits: 4, instructor: 'Dr. Rao' },
  { id: 2, name: 'React JS Advanced', credits: 4, instructor: 'Prof. Nair' },
  { id: 3, name: 'Microservices & Kafka', credits: 3, instructor: 'Dr. Iyer' }
];

// Exercise 2: Wrap StudentList and CourseList with withLogger HOC
const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

export default function App() {
  const [showStudents, setShowStudents] = useState(true);
  const [showCourses, setShowCourses] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`${time} — ${message}`, ...prev].slice(0, 10));
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1>Day 19 — Higher Order Components &amp; Render Props</h1>
        <p>withLogger HOC · Wrapping StudentList &amp; CourseList · Render Props · Comparison</p>
      </header>

      <main className="container">
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="row">
            <div>
              <h2>Ex 1 &amp; 2: Live <code>withLogger</code> HOC Controls</h2>
              <p className="muted">Toggle either wrapped component to trigger mount/unmount logs (also printed to browser DevTools console).</p>
            </div>
            <div className="btn-row">
              <button className="btn sm" onClick={() => setShowStudents((v) => !v)}>
                {showStudents ? 'Hide StudentList' : 'Show StudentList'}
              </button>
              <button className="btn sm alt" onClick={() => setShowCourses((v) => !v)}>
                {showCourses ? 'Hide CourseList' : 'Show CourseList'}
              </button>
              <button className="btn sm secondary" onClick={() => setLogs([])}>Clear Log</button>
            </div>
          </div>
          <ul className="log-list">
            {logs.length === 0 ? <li className="muted">No events logged yet.</li> : logs.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </div>

        <div className="two-col">
          {showStudents && <LoggedStudentList students={STUDENTS} onLog={addLog} />}
          {showCourses && <LoggedCourseList courses={COURSES} onLog={addLog} />}
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <h2>Ex 3: Render Props Pattern (<code>&lt;DataCounter render=&#123;...&#125; /&gt;</code>)</h2>
          <p className="muted" style={{ marginBottom: 14 }}>The same <code>DataCounter</code> component drives two completely different UIs via its <code>render</code> prop:</p>
          <div className="two-col">
            <DataCounter
              initialCount={1}
              render={({ count, increment, decrement, reset }) => (
                <div className="mini-card">
                  <h3>UI #1 — Button Counter</h3>
                  <div className="big-num">{count}</div>
                  <div className="btn-row">
                    <button className="btn sm" onClick={increment}>+1</button>
                    <button className="btn sm secondary" onClick={decrement}>-1</button>
                    <button className="btn sm danger" onClick={reset}>Reset</button>
                  </div>
                </div>
              )}
            />
            <DataCounter
              initialCount={5}
              render={({ count, increment, reset }) => (
                <div className="mini-card">
                  <h3>UI #2 — Progress Bar</h3>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${Math.min(count * 10, 100)}%` }} />
                  </div>
                  <p className="muted">Completed: <strong>{Math.min(count * 10, 100)}%</strong> ({count}/10)</p>
                  <div className="btn-row">
                    <button className="btn sm alt" onClick={increment}>+10%</button>
                    <button className="btn sm secondary" onClick={reset}>Reset</button>
                  </div>
                </div>
              )}
            />
          </div>
        </div>

        <PatternComparison />
      </main>
    </div>
  );
}

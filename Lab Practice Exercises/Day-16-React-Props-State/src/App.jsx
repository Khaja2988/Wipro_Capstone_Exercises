import React from 'react';
import Counter from './components/Counter';
import MarksCalculator from './components/MarksCalculator';
import StudentSearch from './components/StudentSearch';

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Day 16 — React Props &amp; State</h1>
        <p>StudentCard (Props) · Counter (useState) · Marks Calculator · Student Search</p>
      </header>
      <main className="container">
        <div className="two-col">
          <Counter />
          <MarksCalculator />
        </div>
        <StudentSearch />
      </main>
    </div>
  );
}

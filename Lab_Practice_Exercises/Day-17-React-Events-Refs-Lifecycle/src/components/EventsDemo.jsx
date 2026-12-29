import React, { useState } from 'react';

// Exercise 1: onClick, onChange, onSubmit events
export default function EventsDemo() {
  const [name, setName] = useState('');
  const [dept, setDept] = useState('CSE');
  const [clicks, setClicks] = useState(0);
  const [submittedList, setSubmittedList] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmittedList((prev) => [{ id: Date.now(), name: name.trim(), dept }, ...prev]);
    setName('');
  }

  return (
    <div className="card">
      <h2>Ex 1: Events (<code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>)</h2>
      <form onSubmit={handleSubmit}>
        <label>Student Name (<code>onChange</code>)</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type a student name..." />
        <label style={{ marginTop: 8 }}>Department (<code>onChange</code>)</label>
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          <option>CSE</option><option>ECE</option><option>IT</option><option>MECH</option>
        </select>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <button className="btn" type="submit">Submit (<code>onSubmit</code>)</button>
          <button className="btn secondary" type="button" onClick={() => setClicks(clicks + 1)}>
            Clicked {clicks}× (<code>onClick</code>)
          </button>
        </div>
      </form>
      {submittedList.length > 0 && (
        <ul className="log-list">
          {submittedList.map((s) => <li key={s.id}><strong>{s.name}</strong> — {s.dept}</li>)}
        </ul>
      )}
    </div>
  );
}

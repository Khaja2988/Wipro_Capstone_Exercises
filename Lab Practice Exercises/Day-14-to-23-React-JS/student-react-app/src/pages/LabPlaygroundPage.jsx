import React, { useEffect, useRef, useState } from 'react';
import RenderPropsDemo from '../components/RenderPropsDemo';

export default function LabPlaygroundPage() {
  // Counter (useState)
  const [count, setCount] = useState(0);

  // Marks Calculator
  const [sub, setSub] = useState({ m1: 80, m2: 75, m3: 90 });
  const total = Number(sub.m1) + Number(sub.m2) + Number(sub.m3);
  const avg = (total / 3).toFixed(2);
  const pass = Number(sub.m1) >= 40 && Number(sub.m2) >= 40 && Number(sub.m3) >= 40;

  // useRef (uncontrolled + DOM focus)
  const inputRef = useRef(null);
  const [refOutput, setRefOutput] = useState('');

  // Lifecycle equivalent using useEffect
  const [lifecycleLog, setLifecycleLog] = useState(['Mounted (useEffect [])']);
  useEffect(() => {
    setLifecycleLog((prev) => [...prev.slice(-4), `Updated count -> ${count} (useEffect [count])`]);
  }, [count]);

  // Controlled Registration Form with validation
  const [reg, setReg] = useState({ name: '', roll: '', email: '', department: 'CSE', gender: 'Female' });
  const [regError, setRegError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  function handleRegSubmit(e) {
    e.preventDefault();
    if (!reg.name.trim() || !reg.roll.trim() || !reg.email.trim()) return setRegError('All fields are required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email)) return setRegError('Please enter a valid email.');
    if (!/^[A-Z0-9]{4,12}$/i.test(reg.roll)) return setRegError('Roll number must be 4–12 letters/digits.');
    setRegError('');
    setSubmitted(reg);
  }

  return (
    <>
      <h2 style={{ marginBottom: 14 }}>React Labs Playground (Pages 8–9)</h2>

      <div className="grid-2">
        <div className="card">
          <h3>Counter (<code>useState</code>) &amp; <code>useEffect</code> Lifecycle</h3>
          <p style={{ fontSize: 32, fontWeight: 800, margin: '8px 0' }}>{count}</p>
          <div className="row" style={{ marginBottom: 12 }}>
            <button className="btn sm" onClick={() => setCount(count + 1)}>+1</button>
            <button className="btn sm secondary" onClick={() => setCount(count - 1)}>-1</button>
            <button className="btn sm danger" onClick={() => setCount(0)}>Reset</button>
          </div>
          <p className="muted"><strong>Lifecycle log:</strong></p>
          <ul style={{ paddingLeft: 18, fontSize: 12.5, color: '#475569' }}>
            {lifecycleLog.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </div>

        <div className="card">
          <h3>Marks Calculator</h3>
          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
            <div className="form-group"><label>Subject 1</label><input type="number" value={sub.m1} onChange={(e) => setSub({ ...sub, m1: e.target.value })} /></div>
            <div className="form-group"><label>Subject 2</label><input type="number" value={sub.m2} onChange={(e) => setSub({ ...sub, m2: e.target.value })} /></div>
            <div className="form-group"><label>Subject 3</label><input type="number" value={sub.m3} onChange={(e) => setSub({ ...sub, m3: e.target.value })} /></div>
          </div>
          <p>Total: <strong>{total}</strong> / 300 · Average: <strong>{avg}</strong></p>
          <span className={`badge ${pass ? 'pass' : 'fail'}`} style={{ marginTop: 6 }}>{pass ? 'PASS' : 'FAIL'}</span>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3><code>useRef</code> &amp; Uncontrolled Input</h3>
          <div className="form-group">
            <label>Uncontrolled Input</label>
            <input ref={inputRef} placeholder="Click Focus or Read Value..." />
          </div>
          <div className="row">
            <button className="btn sm" onClick={() => inputRef.current?.focus()}>Focus Input</button>
            <button className="btn sm secondary" onClick={() => setRefOutput(inputRef.current?.value || '(empty)')}>Read Value</button>
          </div>
          {refOutput && <p className="muted" style={{ marginTop: 8 }}>Read via ref: <strong>{refOutput}</strong></p>}
        </div>

        <div className="card">
          <h3>Render Props Example</h3>
          <RenderPropsDemo render={({ count: rpCount, increment, reset }) => (
            <div>
              <p style={{ marginBottom: 10 }}>Shared counter value from render prop: <strong>{rpCount}</strong></p>
              <div className="row">
                <button className="btn sm" onClick={increment}>Increment</button>
                <button className="btn sm secondary" onClick={reset}>Reset</button>
              </div>
            </div>
          )} />
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Reusable Student Registration Form (Controlled + Validated)</h3>
        {regError && <div className="banner error">{regError}</div>}
        <form onSubmit={handleRegSubmit}>
          <div className="grid">
            <div className="form-group"><label>Student Name</label><input value={reg.name} onChange={(e) => setReg({ ...reg, name: e.target.value })} /></div>
            <div className="form-group"><label>Roll Number</label><input value={reg.roll} onChange={(e) => setReg({ ...reg, roll: e.target.value })} placeholder="e.g., CS202601" /></div>
            <div className="form-group"><label>Email</label><input value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} placeholder="asha@example.com" /></div>
            <div className="form-group"><label>Department</label>
              <select value={reg.department} onChange={(e) => setReg({ ...reg, department: e.target.value })}>
                <option>CSE</option><option>ECE</option><option>IT</option><option>MECH</option>
              </select>
            </div>
            <div className="form-group"><label>Gender</label>
              <select value={reg.gender} onChange={(e) => setReg({ ...reg, gender: e.target.value })}>
                <option>Female</option><option>Male</option><option>Other</option>
              </select>
            </div>
          </div>
          <button className="btn" type="submit">Submit Registration</button>
        </form>
        {submitted && (
          <div className="banner success" style={{ marginTop: 12 }}>
            Submitted: <strong>{submitted.name}</strong> ({submitted.roll}) · {submitted.department} · {submitted.gender} · {submitted.email}
          </div>
        )}
      </div>

      <div className="card">
        <h3>Normal Components vs HOC vs Render Props</h3>
        <table>
          <thead><tr><th>Pattern</th><th>How Logic Is Shared</th><th>Example Here</th></tr></thead>
          <tbody>
            <tr><td><strong>Normal Component</strong></td><td>Props &amp; composition</td><td><code>StudentCard</code></td></tr>
            <tr><td><strong>Higher Order Component</strong></td><td>Function returning an enhanced component</td><td><code>withLogger(StudentList)</code></td></tr>
            <tr><td><strong>Render Props</strong></td><td>Component accepts a <code>render</code> function prop</td><td><code>RenderPropsDemo</code></td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

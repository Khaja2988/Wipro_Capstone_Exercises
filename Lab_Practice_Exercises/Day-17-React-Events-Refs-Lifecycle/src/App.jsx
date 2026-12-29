import React, { useCallback, useState } from 'react';
import EventsDemo from './components/EventsDemo';
import UseRefDemo from './components/UseRefDemo';
import ClassLifecycleDemo from './components/ClassLifecycleDemo';
import FunctionalLifecycleDemo from './components/FunctionalLifecycleDemo';

export default function App() {
  const [showClass, setShowClass] = useState(true);
  const [showFunc, setShowFunc] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((msg) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`${time} — ${msg}`, ...prev].slice(0, 12));
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1>Day 17 — React Events, Refs &amp; Lifecycle</h1>
        <p>onClick / onChange / onSubmit · useRef DOM Access · Class Lifecycle vs useEffect</p>
      </header>
      <main className="container">
        <div className="two-col">
          <EventsDemo />
          <UseRefDemo />
        </div>

        <div className="card">
          <div className="row" style={{ marginBottom: 14 }}>
            <h2>Ex 3 &amp; 4: Class Lifecycle vs <code>useEffect</code></h2>
            <div className="btn-row">
              <button className="btn sm secondary" onClick={() => setShowClass((v) => !v)}>
                {showClass ? 'Unmount Class' : 'Mount Class'}
              </button>
              <button className="btn sm secondary" onClick={() => setShowFunc((v) => !v)}>
                {showFunc ? 'Unmount useEffect' : 'Mount useEffect'}
              </button>
              <button className="btn sm danger" onClick={() => setLogs([])}>Clear Log</button>
            </div>
          </div>

          <div className="two-col" style={{ marginBottom: 14 }}>
            {showClass && <ClassLifecycleDemo onLog={addLog} />}
            {showFunc && <FunctionalLifecycleDemo onLog={addLog} />}
          </div>

          <ul className="log-list">
            {logs.length === 0 ? <li className="muted">Mount, update, or unmount a component to see lifecycle logs.</li> : logs.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </div>
      </main>
    </div>
  );
}

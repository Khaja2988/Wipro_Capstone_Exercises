import React from 'react';
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { STUDENTS } from './data/students';

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="fade-in">
      <div className="hero">
        <h1>Day 21 — Routing Transitions &amp; Node.js</h1>
        <p>Nested routes (<code>&lt;Outlet /&gt;</code>), dynamic routes (<code>/students/:id</code>), smooth page transitions &amp; Node.js HTTP/JSON servers.</p>
        <div className="btn-row" style={{ marginTop: 14 }}>
          <button className="btn light" onClick={() => navigate('/students')}>Explore Nested Routes</button>
          <button className="btn light-outline" onClick={() => navigate('/students/1')}>Jump to Student #1</button>
        </div>
      </div>
      <div className="grid-3">
        <div className="card"><h3>Ex 1: Nested Routing</h3><p className="muted">Parent <code>/students</code> layout renders child views via <code>&lt;Outlet /&gt;</code>.</p></div>
        <div className="card"><h3>Ex 2: Dynamic Routing</h3><p className="muted"><code>useParams()</code> extracts <code>:id</code> for <code>/students/:id</code> and <code>/students/:id/marks</code>.</p></div>
        <div className="card"><h3>Ex 3: Navigation</h3><p className="muted"><code>NavLink</code>, <code>Link</code>, and programmatic <code>useNavigate()</code> prev/next/back controls.</p></div>
      </div>
    </div>
  );
}

// Exercise 1: Parent Layout containing nested <Outlet />
function StudentsLayout() {
  return (
    <div className="fade-in layout-grid">
      <aside className="card side-list">
        <h3>Students (Nested Menu)</h3>
        <NavLink to="/students" end className="side-item">Overview</NavLink>
        {STUDENTS.map((s) => (
          <NavLink key={s.id} to={`/students/${s.id}`} className="side-item">
            <span>#{s.id} {s.name}</span>
            <span className="pill">{s.department}</span>
          </NavLink>
        ))}
      </aside>
      <section className="outlet-panel">
        <Outlet />
      </section>
    </div>
  );
}

function StudentsOverview() {
  return (
    <div className="card fade-in">
      <h2>Students Overview</h2>
      <p className="muted" style={{ marginBottom: 14 }}>Select any student on the left to load the nested dynamic route <code>/students/:id</code>.</p>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Action</th></tr></thead>
        <tbody>
          {STUDENTS.map((s) => (
            <tr key={s.id}>
              <td>#{s.id}</td>
              <td><strong>{s.name}</strong></td>
              <td>{s.department}</td>
              <td><Link className="btn sm" to={`/students/${s.id}`}>Open Profile</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Exercise 2 & 3: Dynamic routing by student ID + prev/next/back navigation
function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const numId = Number(id);
  const student = STUDENTS.find((s) => s.id === numId);

  if (!student) {
    return (
      <div className="card fade-in">
        <h2>Student Not Found</h2>
        <p className="muted">No student with ID <code>{id}</code>.</p>
        <button className="btn sm" style={{ marginTop: 12 }} onClick={() => navigate('/students')}>Back to Overview</button>
      </div>
    );
  }

  return (
    <div className="card fade-in" key={id}>
      <div className="row" style={{ marginBottom: 12 }}>
        <div>
          <span className="pill">Route: /students/{student.id}</span>
          <h2 style={{ marginTop: 6 }}>{student.name}</h2>
        </div>
        <div className="btn-row">
          <button className="btn sm secondary" disabled={numId <= 1} onClick={() => navigate(`/students/${numId - 1}`)}>← Prev</button>
          <button className="btn sm secondary" disabled={numId >= STUDENTS.length} onClick={() => navigate(`/students/${numId + 1}`)}>Next →</button>
        </div>
      </div>
      <table>
        <tbody>
          <tr><th>ID</th><td>{student.id}</td></tr>
          <tr><th>Name</th><td>{student.name}</td></tr>
          <tr><th>Department</th><td>{student.department}</td></tr>
          <tr><th>Email</th><td>{student.email}</td></tr>
        </tbody>
      </table>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <Link className="btn sm" to={`/students/${student.id}/marks`}>View Marks Breakdown</Link>
        <Link className="btn sm secondary" to="/students">Back to Overview</Link>
      </div>
    </div>
  );
}

function StudentMarks() {
  const { id } = useParams();
  const student = STUDENTS.find((s) => s.id === Number(id));
  if (!student) return <div className="card"><p>Student not found.</p></div>;

  const total = student.marks.java + student.marks.react + student.marks.sql;
  const avg = (total / 3).toFixed(2);

  return (
    <div className="card fade-in" key={`marks-${id}`}>
      <span className="pill">Nested Route: /students/{student.id}/marks</span>
      <h2 style={{ margin: '8px 0 12px' }}>{student.name} — Marks Report</h2>
      <table>
        <thead><tr><th>Subject</th><th>Marks</th></tr></thead>
        <tbody>
          <tr><td>Java &amp; Spring Boot</td><td><strong>{student.marks.java}</strong> / 100</td></tr>
          <tr><td>React JS</td><td><strong>{student.marks.react}</strong> / 100</td></tr>
          <tr><td>MySQL &amp; JPA</td><td><strong>{student.marks.sql}</strong> / 100</td></tr>
          <tr><th>Total / Average</th><th>{total} / 300 ({avg}%)</th></tr>
        </tbody>
      </table>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <Link className="btn sm secondary" to={`/students/${student.id}`}>← Back to Profile</Link>
      </div>
    </div>
  );
}

function NodeJsPage() {
  return (
    <div className="card fade-in">
      <h2>Ex 4–6: Node.js Core &amp; HTTP Servers</h2>
      <p className="muted" style={{ margin: '6px 0 14px' }}>Run these commands inside <code>Day-21-Routing-And-NodeJS/</code>:</p>
      <table>
        <thead><tr><th>File</th><th>Purpose</th><th>URL / Output</th></tr></thead>
        <tbody>
          <tr><td><code>nodejs-servers/basic-server.js</code></td><td>Basic <code>http</code> module server (Ex 4)</td><td><code>http://localhost:3011</code></td></tr>
          <tr><td><code>nodejs-servers/student-json-server.js</code></td><td>JSON Student API server (Ex 6)</td><td><code>http://localhost:3012/students</code></td></tr>
          <tr><td><code>nodejs-servers/core-concepts-demo.js</code></td><td>Modules, Buffers, Streams &amp; <code>fs</code> (Ex 5)</td><td>Console + <code>sample-output.txt</code></td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <Link to="/" className="brand">Day 21 · Routing &amp; Node</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Students (Nested)</NavLink>
          <NavLink to="/nodejs">Node.js Servers</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<StudentsOverview />} />
            <Route path=":id" element={<StudentDetail />} />
            <Route path=":id/marks" element={<StudentMarks />} />
          </Route>
          <Route path="/nodejs" element={<NodeJsPage />} />
        </Routes>
      </main>
    </div>
  );
}

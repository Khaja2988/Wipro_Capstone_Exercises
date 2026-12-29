import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import StudentList from '../components/StudentList';
import { INITIAL_STUDENTS } from '../data/mockData';

const API_URL = 'http://localhost:8090/students';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [editingId, setEditingId] = useState(null);
  const [usingMock, setUsingMock] = useState(false);
  const [form, setForm] = useState({ studentName: '', department: 'CSE', email: '', marks: '' });

  async function fetchStudents() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setStudents(data);
      setUsingMock(false);
      setNotice({ type: 'success', text: 'Connected to Spring Boot REST API (http://localhost:8090/students).' });
    } catch {
      setStudents(INITIAL_STUDENTS);
      setUsingMock(true);
      setNotice({ type: 'info', text: 'Spring Boot backend (:8090) offline — running with local sample data (all CRUD works locally too!).' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchStudents(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.studentName.trim() || !form.email.includes('@')) {
      return setNotice({ type: 'error', text: 'Enter a valid student name and email.' });
    }
    const payload = { ...form, marks: Number(form.marks) };

    if (usingMock) {
      if (editingId) {
        setStudents((prev) => prev.map((s) => s.studentId === editingId ? { ...s, ...payload } : s));
        setNotice({ type: 'success', text: 'Student updated (local mode).' });
      } else {
        const nextId = Math.max(0, ...students.map((s) => s.studentId)) + 1;
        setStudents((prev) => [...prev, { studentId: nextId, ...payload }]);
        setNotice({ type: 'success', text: 'Student registered (local mode).' });
      }
      resetForm();
      return;
    }

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setNotice({ type: 'success', text: editingId ? 'Student updated via API.' : 'Student created via API.' });
      resetForm();
      fetchStudents();
    } catch (err) {
      setNotice({ type: 'error', text: `API error: ${err.message}` });
    }
  }

  async function handleDelete(id) {
    if (usingMock) {
      setStudents((prev) => prev.filter((s) => s.studentId !== id));
      setNotice({ type: 'success', text: 'Student deleted (local mode).' });
      return;
    }
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setNotice({ type: 'success', text: 'Student deleted via API.' });
      fetchStudents();
    } catch (err) {
      setNotice({ type: 'error', text: `Delete failed: ${err.message}` });
    }
  }

  function startEdit(s) {
    setEditingId(s.studentId);
    setForm({ studentName: s.studentName, department: s.department, email: s.email || '', marks: String(s.marks) });
  }

  function resetForm() {
    setEditingId(null);
    setForm({ studentName: '', department: 'CSE', email: '', marks: '' });
  }

  const filtered = students.filter((s) =>
    s.studentName.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2 style={{ marginBottom: 12 }}>Students — Search &amp; Backend API CRUD</h2>
      {notice.text && <div className={`banner ${notice.type}`}>{notice.text}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>{editingId ? `Update Student #${editingId}` : 'Register Student'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group"><label>Name</label><input value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} required /></div>
            <div className="form-group"><label>Department</label>
              <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                <option>CSE</option><option>ECE</option><option>IT</option><option>MECH</option>
              </select>
            </div>
            <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="form-group"><label>Marks (0–100)</label><input type="number" min="0" max="100" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} required /></div>
            <div className="row">
              <button className="btn" type="submit">{editingId ? 'Update' : 'Add Student'}</button>
              {editingId && <button className="btn secondary" type="button" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
        </div>

        <div className="card">
          <h3>Search &amp; Manage ({filtered.length})</h3>
          <div className="form-group">
            <input placeholder="Search by name or department..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          {loading ? <p className="muted">Loading students...</p> : (
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Dept</th><th>Marks</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.studentId}>
                    <td>{s.studentId}</td><td><strong>{s.studentName}</strong></td><td>{s.department}</td><td>{s.marks}</td>
                    <td className="row">
                      <button className="btn sm secondary" onClick={() => startEdit(s)}>Edit</button>
                      <button className="btn sm danger" onClick={() => handleDelete(s.studentId)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Nested dynamic route renders here when visiting /students/:id */}
      <Outlet />

      <h3 style={{ margin: '18px 0 12px' }}>Card View (Click any card for dynamic route <code>/students/:id</code>)</h3>
      <StudentList students={filtered} />
    </>
  );
}

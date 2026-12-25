import React, { useCallback, useEffect, useState } from 'react';
import StudentForm from './components/StudentForm';
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from './services/studentApi';

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const showSuccess = (text) => {
    setSuccess(text);
    setTimeout(() => setSuccess(''), 3500);
  };

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(`Could not reach Spring Boot API (http://localhost:8090/students): ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  async function handleSave(payload) {
    setSaving(true);
    setError('');
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.studentId, payload);
        showSuccess(`Updated student #${editingStudent.studentId} via PUT /students/${editingStudent.studentId}`);
        setEditingStudent(null);
      } else {
        const created = await createStudent(payload);
        showSuccess(`Registered student #${created.studentId} (${created.studentName}) via POST /students`);
      }
      await loadStudents();
    } catch (err) {
      setError(`Save failed: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    setError('');
    try {
      await deleteStudent(student.studentId);
      if (editingStudent?.studentId === student.studentId) {
        setEditingStudent(null);
      }
      showSuccess(`Deleted student #${student.studentId} (${student.studentName}) via DELETE /students/${student.studentId}`);
      await loadStudents();
    } catch (err) {
      setError(`Delete failed: ${err.message}`);
    }
  }

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    const matchesSearch = s.studentName.toLowerCase().includes(q)
      || (s.email || '').toLowerCase().includes(q)
      || String(s.studentId).includes(q);
    const matchesDept = deptFilter === 'ALL' || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const avgMarks = students.length
    ? (students.reduce((acc, s) => acc + Number(s.marks || 0), 0) / students.length).toFixed(1)
    : '0.0';
  const passedCount = students.filter((s) => Number(s.marks) >= 40).length;

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Day 22 — React Student Management Mini-Project</h1>
          <p>Live <code>fetch()</code> Integration with Spring Boot REST API (<code>http://localhost:8090/students</code>)</p>
        </div>
        <button className="btn light" onClick={loadStudents} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh API'}
        </button>
      </header>

      <main className="container">
        <div className="kpi-grid">
          <div className="kpi"><span className="kpi-label">Total Students</span><strong className="kpi-value">{students.length}</strong></div>
          <div className="kpi"><span className="kpi-label">Passed (&ge; 40)</span><strong className="kpi-value green">{passedCount}</strong></div>
          <div className="kpi"><span className="kpi-label">Average Marks</span><strong className="kpi-value">{avgMarks}%</strong></div>
          <div className="kpi"><span className="kpi-label">Backend Status</span><strong className={`kpi-value ${error ? 'red' : 'green'}`}>{error ? 'Offline' : 'Connected'}</strong></div>
        </div>

        {loading && <div className="banner info">Loading students from Spring Boot API...</div>}
        {error && (
          <div className="banner error row">
            <span>{error}</span>
            <button className="btn sm danger" onClick={loadStudents}>Retry</button>
          </div>
        )}
        {success && <div className="banner success">{success}</div>}

        <div className="main-grid">
          <StudentForm
            editingStudent={editingStudent}
            saving={saving}
            onSave={handleSave}
            onCancel={() => setEditingStudent(null)}
          />

          <div className="card">
            <div className="row" style={{ marginBottom: 12 }}>
              <h2>Student List ({filtered.length})</h2>
            </div>
            <div className="search-row">
              <input
                placeholder="Search by name, email, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
                <option value="ALL">All Departments</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="IT">IT</option>
                <option value="CS&IT">CS&amp;IT</option>
                <option value="MECH">MECH</option>
              </select>
            </div>

            {!loading && filtered.length === 0 ? (
              <p className="empty">No matching student records found. Register a student using the form.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>ID</th><th>Name</th><th>Dept</th><th>Email</th><th>Marks</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {filtered.map((s) => (
                      <tr key={s.studentId}>
                        <td>#{s.studentId}</td>
                        <td><strong>{s.studentName}</strong></td>
                        <td><span className="badge">{s.department}</span></td>
                        <td className="muted">{s.email}</td>
                        <td>
                          <span className={`badge ${s.marks >= 40 ? 'pass' : 'fail'}`}>{s.marks}</span>
                        </td>
                        <td className="btn-row">
                          <button className="btn sm secondary" onClick={() => setEditingStudent(s)}>Edit</button>
                          <button className="btn sm danger" onClick={() => handleDelete(s)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

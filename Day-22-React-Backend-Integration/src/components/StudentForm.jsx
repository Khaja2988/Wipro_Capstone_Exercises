import React, { useEffect, useState } from 'react';

const EMPTY_FORM = {
  studentName: '',
  department: 'CSE',
  email: '',
  marks: ''
};

// Exercise 2: Reusable form for both Student Registration (POST) and Update (PUT)
export default function StudentForm({ editingStudent, saving, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setForm({
        studentName: editingStudent.studentName || '',
        department: editingStudent.department || 'CSE',
        email: editingStudent.email || '',
        marks: String(editingStudent.marks ?? '')
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingStudent]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.studentName.trim()) return setError('Student name is required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Enter a valid email address.');
    const marksNum = Number(form.marks);
    if (Number.isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      return setError('Marks must be between 0 and 100.');
    }
    setError('');
    onSave({
      studentName: form.studentName.trim(),
      department: form.department,
      email: form.email.trim(),
      marks: marksNum
    });
  }

  return (
    <div className="card">
      <h2>{editingStudent ? `Update Student #${editingStudent.studentId}` : 'Register New Student'}</h2>
      {error && <div className="banner error">{error}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="s-name">Student Name *</label>
          <input
            id="s-name"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            placeholder="e.g., Asha Rao"
          />
        </div>
        <div className="two-tight">
          <div className="form-group">
            <label htmlFor="s-dept">Department *</label>
            <select
              id="s-dept"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="CS&IT">CS&amp;IT</option>
              <option value="MECH">MECH</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="s-marks">Marks (0–100) *</label>
            <input
              id="s-marks"
              type="number"
              min="0"
              max="100"
              value={form.marks}
              onChange={(e) => setForm({ ...form, marks: e.target.value })}
              placeholder="85"
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="s-email">Email *</label>
          <input
            id="s-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="asha@example.com"
          />
        </div>
        <div className="btn-row">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingStudent ? 'Update Student' : 'Register Student'}
          </button>
          {editingStudent && (
            <button className="btn secondary" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

import React, { useState } from 'react';
import { validateStudentForm } from '../utils/validation';

const INITIAL_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: 'CSE',
  gender: 'Female'
};

// Exercise 1, 2 & 4: Reusable Controlled Student Registration Form with validation
export default function ControlledRegistrationForm({
  title = 'Controlled Registration Form',
  submitLabel = 'Register Student',
  onRegister
}) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateStudentForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onRegister({
      ...form,
      studentName: form.studentName.trim(),
      rollNumber: form.rollNumber.trim().toUpperCase(),
      email: form.email.trim(),
      mode: 'Controlled',
      submittedAt: new Date().toLocaleTimeString()
    });
    setForm(INITIAL_STATE);
    setErrors({});
  }

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 10 }}>
        <h2>{title}</h2>
        <span className="badge controlled">useState</span>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="c-name">Student Name *</label>
          <input id="c-name" name="studentName" value={form.studentName} onChange={handleChange} placeholder="e.g., Asha Rao" />
          {errors.studentName && <p className="err">{errors.studentName}</p>}
        </div>

        <div className="two-col-tight">
          <div className="form-group">
            <label htmlFor="c-roll">Roll Number *</label>
            <input id="c-roll" name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="e.g., CS202601" />
            {errors.rollNumber && <p className="err">{errors.rollNumber}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="c-dept">Department *</label>
            <select id="c-dept" name="department" value={form.department} onChange={handleChange}>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
              <option value="CIVIL">CIVIL</option>
            </select>
            {errors.department && <p className="err">{errors.department}</p>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="c-email">Email *</label>
          <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="asha@example.com" />
          {errors.email && <p className="err">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Gender *</label>
          <div className="radio-row">
            {['Female', 'Male', 'Other'].map((g) => (
              <label key={g} className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleChange}
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
          {errors.gender && <p className="err">{errors.gender}</p>}
        </div>

        <div className="btn-row">
          <button className="btn" type="submit">{submitLabel}</button>
          <button className="btn secondary" type="button" onClick={() => { setForm(INITIAL_STATE); setErrors({}); }}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

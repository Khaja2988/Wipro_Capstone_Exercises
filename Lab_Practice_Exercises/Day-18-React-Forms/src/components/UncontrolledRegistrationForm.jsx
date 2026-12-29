import React, { useRef, useState } from 'react';
import { validateStudentForm } from '../utils/validation';

// Exercise 3 & 4: Uncontrolled Student Registration Form using useRef
export default function UncontrolledRegistrationForm({ onRegister }) {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const deptRef = useRef(null);
  const genderRef = useRef(null);
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const values = {
      studentName: nameRef.current?.value || '',
      rollNumber: rollRef.current?.value || '',
      email: emailRef.current?.value || '',
      department: deptRef.current?.value || '',
      gender: genderRef.current?.value || ''
    };

    const validationErrors = validateStudentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onRegister({
      ...values,
      studentName: values.studentName.trim(),
      rollNumber: values.rollNumber.trim().toUpperCase(),
      email: values.email.trim(),
      mode: 'Uncontrolled',
      submittedAt: new Date().toLocaleTimeString()
    });
    e.target.reset();
    setErrors({});
  }

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 10 }}>
        <h2>Uncontrolled Registration Form</h2>
        <span className="badge uncontrolled">useRef</span>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="u-name">Student Name *</label>
          <input id="u-name" ref={nameRef} defaultValue="" placeholder="e.g., Rahul Verma" />
          {errors.studentName && <p className="err">{errors.studentName}</p>}
        </div>

        <div className="two-col-tight">
          <div className="form-group">
            <label htmlFor="u-roll">Roll Number *</label>
            <input id="u-roll" ref={rollRef} defaultValue="" placeholder="e.g., EC202604" />
            {errors.rollNumber && <p className="err">{errors.rollNumber}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="u-dept">Department *</label>
            <select id="u-dept" ref={deptRef} defaultValue="ECE">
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
          <label htmlFor="u-email">Email *</label>
          <input id="u-email" ref={emailRef} type="email" defaultValue="" placeholder="rahul@example.com" />
          {errors.email && <p className="err">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="u-gender">Gender *</label>
          <select id="u-gender" ref={genderRef} defaultValue="Male">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="err">{errors.gender}</p>}
        </div>

        <div className="btn-row">
          <button className="btn alt" type="submit">Submit (Ref)</button>
          <button className="btn secondary" type="reset" onClick={() => setErrors({})}>Reset</button>
        </div>
      </form>
    </div>
  );
}

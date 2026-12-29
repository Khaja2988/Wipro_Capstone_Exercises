import React, { useState } from 'react';

// Exercise 3: Marks Calculator (total, average, Pass/Fail)
export default function MarksCalculator() {
  const [marks, setMarks] = useState({ subject1: 80, subject2: 75, subject3: 90 });

  const s1 = Number(marks.subject1) || 0;
  const s2 = Number(marks.subject2) || 0;
  const s3 = Number(marks.subject3) || 0;
  const total = s1 + s2 + s3;
  const average = (total / 3).toFixed(2);
  const passed = s1 >= 40 && s2 >= 40 && s3 >= 40;

  return (
    <div className="card">
      <h2>Marks Calculator</h2>
      <div className="inputs-3">
        <div>
          <label>Subject 1</label>
          <input type="number" min="0" max="100" value={marks.subject1}
            onChange={(e) => setMarks({ ...marks, subject1: e.target.value })} />
        </div>
        <div>
          <label>Subject 2</label>
          <input type="number" min="0" max="100" value={marks.subject2}
            onChange={(e) => setMarks({ ...marks, subject2: e.target.value })} />
        </div>
        <div>
          <label>Subject 3</label>
          <input type="number" min="0" max="100" value={marks.subject3}
            onChange={(e) => setMarks({ ...marks, subject3: e.target.value })} />
        </div>
      </div>
      <div className="result-box">
        <span>Total: <strong>{total}</strong> / 300</span>
        <span>Average: <strong>{average}</strong></span>
        <span className={`badge ${passed ? 'pass' : 'fail'}`}>{passed ? 'PASS' : 'FAIL'}</span>
      </div>
    </div>
  );
}

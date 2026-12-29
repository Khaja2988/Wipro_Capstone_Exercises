import React, { useRef, useState } from 'react';

// Exercise 2: useRef to focus input, read input value, and access DOM element directly
export default function UseRefDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [readValue, setReadValue] = useState('');

  function focusInput() {
    inputRef.current?.focus();
  }

  function readInput() {
    setReadValue(inputRef.current?.value || '(empty)');
  }

  function highlightBox() {
    if (!boxRef.current) return;
    const isActive = boxRef.current.dataset.highlighted === 'true';
    boxRef.current.dataset.highlighted = String(!isActive);
    boxRef.current.style.background = isActive ? '#f8fafc' : '#dbeafe';
    boxRef.current.style.borderColor = isActive ? '#cbd5e1' : '#2563eb';
  }

  return (
    <div className="card">
      <h2>Ex 2: <code>useRef</code> DOM Access</h2>
      <label>Uncontrolled Input</label>
      <input ref={inputRef} placeholder="Click Focus or type & Read Value..." />
      <div className="btn-row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={focusInput}>Focus Input</button>
        <button className="btn secondary" onClick={readInput}>Read Value</button>
        <button className="btn secondary" onClick={highlightBox}>Toggle DOM Style</button>
      </div>
      {readValue && <p className="muted" style={{ marginTop: 10 }}>Value read via ref: <strong>{readValue}</strong></p>}
      <div ref={boxRef} className="dom-box" data-highlighted="false">
        Direct DOM element accessed via <code>boxRef.current</code>
      </div>
    </div>
  );
}

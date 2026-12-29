import React, { useState } from 'react';

// Exercise 2: Counter application using useState
export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <h2>Counter (<code>useState</code>)</h2>
      <div className="big-num">{count}</div>
      <div className="btn-row">
        <button className="btn" onClick={() => setCount(count + 1)}>Increment</button>
        <button className="btn secondary" onClick={() => setCount(count - 1)}>Decrement</button>
        <button className="btn danger" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

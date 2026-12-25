import React, { useEffect, useState } from 'react';

// Exercise 4: Equivalent lifecycle functionality using useEffect
export default function FunctionalLifecycleDemo({ onLog }) {
  const [count, setCount] = useState(0);

  // componentDidMount + componentWillUnmount equivalent
  useEffect(() => {
    onLog('[useEffect] Mounted (empty dependency array [])');
    return () => {
      onLog('[useEffect] Unmounted (cleanup return function)');
    };
  }, [onLog]);

  // componentDidUpdate equivalent for `count`
  useEffect(() => {
    if (count > 0) {
      onLog(`[useEffect] Updated — count is now ${count}`);
    }
  }, [count, onLog]);

  return (
    <div className="mini-card">
      <h3>Functional (<code>useEffect</code>)</h3>
      <p>Count: <strong>{count}</strong></p>
      <button className="btn sm" onClick={() => setCount((c) => c + 1)}>
        Update State
      </button>
    </div>
  );
}

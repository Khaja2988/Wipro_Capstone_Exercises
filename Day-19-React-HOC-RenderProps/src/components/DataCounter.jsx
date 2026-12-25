import React, { useState } from 'react';

// Exercise 3: Render Props component sharing counter/filter logic via a `render` function prop
export default function DataCounter({ initialCount = 0, render }) {
  const [count, setCount] = useState(initialCount);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(initialCount);

  return render({ count, increment, decrement, reset });
}

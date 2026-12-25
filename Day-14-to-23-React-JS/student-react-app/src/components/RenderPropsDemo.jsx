import React, { useState } from 'react';

// Render Props example: shares toggle/count logic via a `render` prop function
export default function RenderPropsDemo({ render }) {
  const [count, setCount] = useState(0);
  const increment = () => setCount((c) => c + 1);
  const reset = () => setCount(0);
  return render({ count, increment, reset });
}

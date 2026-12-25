import React, { useEffect } from 'react';

// Higher Order Component (HOC) that logs component mount & render events
export default function withLogger(WrappedComponent, label) {
  function WithLoggerComponent(props) {
    const name = label || WrappedComponent.displayName || WrappedComponent.name || 'Component';
    useEffect(() => {
      console.log(`[withLogger] Mounted: ${name}`);
      return () => console.log(`[withLogger] Unmounted: ${name}`);
    }, [name]);

    console.log(`[withLogger] Rendering: ${name}`, props);
    return (
      <div>
        <div className="banner info" style={{ padding: '6px 10px', fontSize: 12 }}>
          Wrapped with <strong>withLogger({name})</strong> — check browser console for lifecycle logs.
        </div>
        <WrappedComponent {...props} />
      </div>
    );
  }
  WithLoggerComponent.displayName = `withLogger(${label || WrappedComponent.name})`;
  return WithLoggerComponent;
}

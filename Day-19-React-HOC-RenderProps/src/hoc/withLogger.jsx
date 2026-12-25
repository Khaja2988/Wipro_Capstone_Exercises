import React, { useEffect } from 'react';

// Exercise 1: Higher Order Component named withLogger
export default function withLogger(WrappedComponent, componentLabel) {
  function ComponentWithLogger(props) {
    const name = componentLabel || WrappedComponent.displayName || WrappedComponent.name || 'Component';
    const { onLog, ...restProps } = props;

    useEffect(() => {
      const mountMsg = `[withLogger] MOUNTED <${name}>`;
      console.log(mountMsg);
      onLog?.(mountMsg);
      return () => {
        const unmountMsg = `[withLogger] UNMOUNTED <${name}>`;
        console.log(unmountMsg);
        onLog?.(unmountMsg);
      };
    }, [name, onLog]);

    useEffect(() => {
      const renderMsg = `[withLogger] RENDERED <${name}> with props keys: ${Object.keys(restProps).join(', ') || 'none'}`;
      console.log(renderMsg);
    });

    return (
      <div className="hoc-wrapper">
        <div className="hoc-banner">
          Wrapped by <code>withLogger({name})</code>
        </div>
        <WrappedComponent {...restProps} />
      </div>
    );
  }

  ComponentWithLogger.displayName = `withLogger(${componentLabel || WrappedComponent.name || 'Component'})`;
  return ComponentWithLogger;
}

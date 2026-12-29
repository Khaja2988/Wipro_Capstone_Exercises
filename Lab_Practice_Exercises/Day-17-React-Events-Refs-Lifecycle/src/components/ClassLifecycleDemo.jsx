import React, { Component } from 'react';

// Exercise 3: Class component lifecycle methods
export default class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    this.props.onLog('[Class] componentDidMount() — component added to DOM');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.props.onLog(`[Class] componentDidUpdate() — count: ${prevState.count} → ${this.state.count}`);
    }
  }

  componentWillUnmount() {
    this.props.onLog('[Class] componentWillUnmount() — cleanup before removal');
  }

  render() {
    return (
      <div className="mini-card">
        <h3>Class Component</h3>
        <p>Count: <strong>{this.state.count}</strong></p>
        <button className="btn sm" onClick={() => this.setState((s) => ({ count: s.count + 1 }))}>
          Update State
        </button>
      </div>
    );
  }
}

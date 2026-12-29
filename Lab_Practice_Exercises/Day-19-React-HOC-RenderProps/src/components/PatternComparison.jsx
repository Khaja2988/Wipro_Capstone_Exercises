import React from 'react';

// Exercise 4: Comparison table — Normal Components vs HOC vs Render Props
export default function PatternComparison() {
  return (
    <div className="card">
      <h2>Ex 4: Normal Components vs HOC vs Render Props</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Criteria</th>
              <th>Normal Component</th>
              <th>Higher Order Component (HOC)</th>
              <th>Render Props</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Definition</strong></td>
              <td>Function/class returning JSX</td>
              <td>Function taking a component &amp; returning an enhanced component</td>
              <td>Component accepting a function prop that returns JSX</td>
            </tr>
            <tr>
              <td><strong>Logic Reuse</strong></td>
              <td>Via props &amp; children composition</td>
              <td>Wraps multiple components with shared behavior (e.g., logging, auth)</td>
              <td>Shares stateful logic dynamically at render time</td>
            </tr>
            <tr>
              <td><strong>Example Here</strong></td>
              <td><code>StudentList</code>, <code>CourseList</code></td>
              <td><code>withLogger(StudentList)</code>, <code>withLogger(CourseList)</code></td>
              <td><code>&lt;DataCounter render=&#123;...&#125; /&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Pros</strong></td>
              <td>Simple, readable, easy to debug</td>
              <td>Clean separation of cross-cutting concerns</td>
              <td>Flexible UI rendering; no wrapper name clashes</td>
            </tr>
            <tr>
              <td><strong>Cons</strong></td>
              <td>Duplication for cross-cutting logic</td>
              <td>Wrapper nesting ("wrapper hell") &amp; prop collisions</td>
              <td>Deep callback nesting if chained heavily</td>
            </tr>
            <tr>
              <td><strong>Modern Note</strong></td>
              <td>Default building block</td>
              <td>Still used in legacy libs &amp; decorators</td>
              <td>Often replaced by Custom Hooks in modern React</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

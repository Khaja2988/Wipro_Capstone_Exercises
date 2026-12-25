import React from 'react';

export default function AboutPage() {
  return (
    <div className="card">
      <h2>About This React JS Lab Suite</h2>
      <p style={{ marginTop: 8 }}>
        Covers all Wipro TalentNext React JS hands-on exercises from <strong>Pages 7–11</strong> of the PDF:
      </p>
      <ul style={{ paddingLeft: 20, marginTop: 10, lineHeight: 1.9 }}>
        <li>Vite project setup &amp; <code>Welcome</code> component</li>
        <li>Reusable <code>Header</code>, <code>Footer</code>, <code>StudentList</code>, <code>StudentDetails</code>, <code>StudentCard</code></li>
        <li>Props, <code>useState</code> Counter, Marks Calculator &amp; Student Search</li>
        <li>Events (<code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>), <code>useRef</code> &amp; <code>useEffect</code> lifecycle</li>
        <li>Controlled &amp; uncontrolled forms with validation</li>
        <li><code>withLogger</code> HOC &amp; Render Props pattern + comparison</li>
        <li>Context API Auth &amp; Protected Routes + Nested/Dynamic React Router</li>
        <li>Spring Boot REST API integration via <code>fetch</code> with loading/error states</li>
      </ul>
    </div>
  );
}

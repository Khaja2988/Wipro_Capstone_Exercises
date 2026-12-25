// Page 10 - Exercise 6: Node.js HTTP server returning student information in JSON format
const http = require('http');

const PORT = 3002;

const students = [
  { studentId: 1, studentName: 'Asha', department: 'CSE', email: 'asha@example.com', marks: 88 },
  { studentId: 2, studentName: 'Rahul', department: 'ECE', email: 'rahul@example.com', marks: 74 },
  { studentId: 3, studentName: 'Kiran', department: 'CSE', email: 'kiran@example.com', marks: 95 }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/students' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(students, null, 2));
    return;
  }

  const match = req.url.match(/^\/students\/(\d+)$/);
  if (match && req.method === 'GET') {
    const found = students.find((s) => s.studentId === Number(match[1]));
    res.writeHead(found ? 200 : 404);
    res.end(JSON.stringify(found || { error: 'Student not found' }, null, 2));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route not found. Try /students or /students/1' }));
});

server.listen(PORT, () => {
  console.log(`Student JSON server running at http://localhost:${PORT}/students`);
});

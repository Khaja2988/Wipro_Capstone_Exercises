// Page 10 - Exercise 4: Basic Node.js HTTP server using the built-in http module
const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello from basic Node.js HTTP server! Requested URL: ${req.url}\n`);
});

server.listen(PORT, () => {
  console.log(`Basic Node.js server running at http://localhost:${PORT}`);
});

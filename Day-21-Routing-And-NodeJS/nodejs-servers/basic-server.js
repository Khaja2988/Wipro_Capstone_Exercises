// Exercise 4: Basic Node.js server using the built-in http module
const http = require('http');

const PORT = 3011;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello from Node.js HTTP Server!\nMethod: ${req.method}\nURL: ${req.url}\n`);
});

server.listen(PORT, () => {
  console.log(`Basic HTTP server listening on http://localhost:${PORT}`);
});

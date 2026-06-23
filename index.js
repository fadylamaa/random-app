const http = require('http');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/healthcheck') {
    res.writeHead(201, { 'Content-Type': 'text/plain' });
    res.end('OK\n');
    return;
  }

  // DO NOT CHANGE THE HTTP CODE
  res.writeHead(403, { 'Content-Type': 'text/plain' });
  // Send the response body "Hello World"
  res.end('Hello World!\n');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

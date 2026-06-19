const fs = require('fs');
const http = require('http');

const HOST = '127.0.0.1';
let port = 8000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Server is listening on port ${server.address().port} and received request for: ${req.url}`);
});

server.on('error', err => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Trying a random available port...`);
        port = 0;
        server.listen(port, HOST);
    } else {
        console.error('Server error:', err.message);
        process.exit(1);
    }
});

console.log(`Starting server on ${HOST}:${port}...`);
server.listen(port, HOST, () => {
    console.log(`Server is listening on ${HOST}:${server.address().port}`);
});
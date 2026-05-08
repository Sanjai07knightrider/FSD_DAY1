const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = Number(process.env.PORT) || 3000;

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World -- 23AI056 -- sanjai');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Set PORT to a free port and try again.`);
    process.exit(1);
  }

  throw error;
});
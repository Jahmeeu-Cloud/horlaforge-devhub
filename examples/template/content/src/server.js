const http = require('node:http');

const serviceName = process.env.SERVICE_NAME || 'horlaforge-service';
const port = Number(process.env.PORT || 8080);

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', service: serviceName }));
      return;
    }

    if (req.url === '/' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          service: serviceName,
          platform: 'HorlaForge',
          status: 'running',
        }),
      );
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  });
}

if (require.main === module) {
  const server = createServer();

  server.listen(port, '0.0.0.0', () => {
    console.log(`${serviceName} listening on port ${port}`);
  });

  function shutdown() {
    console.log('Shutting down gracefully...');
    server.close(() => process.exit(0));
  }

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = { createServer };

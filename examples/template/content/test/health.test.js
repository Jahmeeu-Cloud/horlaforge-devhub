const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../src/server');

const server = createServer();

after(() => {
  server.close();
});

test('GET /health returns healthy status', async () => {
  await new Promise((resolve) => server.listen(0, resolve));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
  assert.equal(body.service, 'horlaforge-service');
});

test('GET / returns service information', async () => {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.platform, 'HorlaForge');
  assert.equal(body.status, 'running');
});

test('unknown routes return 404', async () => {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/unknown`);

  assert.equal(response.status, 404);
});

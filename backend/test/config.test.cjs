const test = require('node:test');
const assert = require('node:assert/strict');

function readConfig() {
  delete require.cache[require.resolve('../src/config')];
  return require('../src/config').config;
}

test('uses the ports exposed by Compose by default', () => {
  delete process.env.HTTP_PORT;
  delete process.env.POSTGRES_PORT;
  const { http, database } = readConfig();
  assert.equal(http.port, 4001);
  assert.equal(database.port, 5432);
});

test('reads custom ports and the database hostname', () => {
  process.env.HTTP_PORT = '8080';
  process.env.POSTGRES_PORT = '5440';
  process.env.POSTGRES_HOST = 'database';
  const { http, database } = readConfig();
  assert.equal(http.port, 8080);
  assert.equal(database.port, 5440);
  assert.equal(database.host, 'database');
});

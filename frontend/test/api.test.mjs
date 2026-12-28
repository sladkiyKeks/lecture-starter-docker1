import test from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import { createServer } from 'vite';

test('loadStatus requests GET /api/status through the proxy', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true },
    define: { 'import.meta.env.VITE_BACKEND_URL': JSON.stringify('/api') },
  });
  const original = axios.defaults.adapter;
  try {
    axios.defaults.adapter = async (config) => {
      assert.equal(config.method, 'get');
      assert.equal(axios.getUri(config), '/api/status');
      return { status: 200, data: { http: 'ok', database: 'ok' }, config };
    };
    const { loadStatus } = await server.ssrLoadModule('/src/lib/api/api.ts');
    const result = await loadStatus();
    assert.deepEqual(result.data, { http: 'ok', database: 'ok' });
  } finally {
    axios.defaults.adapter = original;
    await server.close();
  }
});

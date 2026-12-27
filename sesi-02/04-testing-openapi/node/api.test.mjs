import assert from 'node:assert/strict';
import { mkdtemp, rm, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { postJson, withServer } from '../../../shared/http.mjs';
import { makeBeforeApp } from '../../alp-dummy/backend-node/before.mjs';
import { makeAfterApp } from '../../alp-dummy/backend-node/after.mjs';
import { openDatabase } from '../../alp-dummy/backend-node/database.mjs';

async function useApi(makeApp, databasePath, use) {
  const database = openDatabase(databasePath);
  try {
    return await withServer(makeApp(database), (url) => use(`${url}/api/items`));
  } finally {
    database.close();
  }
}

const variants = [['before', makeBeforeApp], ['after', makeAfterApp]];

for (const [version, makeApp] of variants) {
  test(`Sesi 2 ${version}: GET kosong, POST, validasi, konflik dan persistensi setelah buka ulang SQLite`, async () => {
    const root = await mkdtemp(join(tmpdir(), 'alp-inventory-'));
    const filename = join(root, 'inventory.sqlite');
    try {
      const item = await useApi(makeApp, filename, async (endpoint) => {
        const initial = await fetch(endpoint);
        assert.equal(initial.status, 200);
        assert.deepEqual(await initial.json(), []);

        const created = await postJson(endpoint, { name: '  Kabel HDMI  ' });
        assert.equal(created.status, 201);
        assert(Number.isSafeInteger(created.body.id));
        assert.equal(created.body.name, 'Kabel HDMI');
        assert.deepEqual(await postJson(endpoint, { name: '  ' }), {
          status: 400, body: { code: 'VALIDATION_ERROR', message: 'Name is required' },
        });
        assert.equal((await postJson(endpoint, { name: 123 })).status, 400);
        assert.deepEqual(await postJson(endpoint, { name: 'x'.repeat(81) }), {
          status: 400, body: { code: 'VALIDATION_ERROR', message: 'Name must be at most 80 characters' },
        });
        assert.deepEqual(await postJson(endpoint, { name: 'kabel hdmi' }), {
          status: 409, body: { code: 'DUPLICATE_ITEM', message: 'An item with that name already exists' },
        });

        const invalidJson = await fetch(endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"name":',
        });
        assert.equal(invalidJson.status, 400);
        assert.deepEqual(await invalidJson.json(), { code: 'INVALID_JSON', message: 'Malformed JSON body' });
        const plainText = await fetch(endpoint, { method: 'POST', body: 'Kabel HDMI' });
        assert.equal(plainText.status, 415);
        assert.deepEqual(await plainText.json(), { code: 'UNSUPPORTED_MEDIA_TYPE', message: 'Request must be JSON' });
        return created.body;
      });

      await useApi(makeApp, filename, async (endpoint) => {
        const response = await fetch(endpoint);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), [item]);
      });
    } finally {
      await rm(filename, { force: true });
      await rmdir(root);
    }
  });
}

test('Sesi 2 setelah refactor: nama unik juga terjaga ketika dua request datang bersamaan', async () => {
  await useApi(makeAfterApp, ':memory:', async (endpoint) => {
    const results = await Promise.all([
      postJson(endpoint, { name: 'Tripod' }),
      postJson(endpoint, { name: 'tripod' }),
    ]);
    assert.deepEqual(results.map(({ status }) => status).sort(), [201, 409]);
    const response = await fetch(endpoint);
    assert.equal((await response.json()).length, 1);
  });
});

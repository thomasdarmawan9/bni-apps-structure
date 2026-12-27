import assert from 'node:assert/strict';
import test from 'node:test';
import { makeItemService } from '../../alp-dummy/backend-node/after/item-service.mjs';
import { DuplicateItemName } from '../../alp-dummy/backend-node/duplicate-item-name.mjs';

test('Sesi 2 unit: service mengirim kunci nama lowercase ke repository', () => {
  const records = [];
  const item = { id: 21, name: 'Kabel HDMI' };
  const repository = {
    insert: (record) => { records.push(record); return item; },
  };
  assert.equal(makeItemService(repository).create({ name: item.name }), item);
  assert.deepEqual(records, [{ name: 'Kabel HDMI', nameKey: 'kabel hdmi' }]);
});

test('Sesi 2 unit: service menolak nama yang sudah ada melalui repository stub', () => {
  const repository = { insert: () => undefined };
  assert.throws(() => makeItemService(repository).create({ name: 'Kabel HDMI' }), DuplicateItemName);
});

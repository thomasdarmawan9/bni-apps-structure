import assert from 'node:assert/strict';
import test from 'node:test';
import express from 'express';
import { findDemos, runDemo } from '../tools/demo.mjs';
import { postJson, withServer } from '../shared/http.mjs';
import { makeQuoteTransfer } from '../sesi-01/01-application-structure/code-contoh-express/after/features/transfers/service.mjs';
import { calculateTotal } from '../sesi-01/02-solid/code-contoh-ocp/after.mjs';
import { makeReadOnlyStore, saveUsing } from '../sesi-01/02-solid/code-contoh-lsp/before.mjs';
import { makeReader } from '../sesi-01/02-solid/code-contoh-lsp/after.mjs';
import { makeGetTransfer } from '../sesi-01/02-solid/code-contoh-dip/use-case.mjs';
import { makeCreateQuote } from '../sesi-01/03-architecture-patterns/code-contoh-clean/core/create-quote.mjs';
import { eventAdapter, makeMemoryAdapter } from '../sesi-01/03-architecture-patterns/code-contoh-hexagonal/after.mjs';
import { makeRegisterTransfer } from '../sesi-01/03-architecture-patterns/code-contoh-hexagonal/core.mjs';
import { Rupiah, TransferBatch } from '../sesi-01/03-architecture-patterns/code-contoh-ddd-tactical/after.mjs';
import { createQuotesApp } from '../sesi-01/04-architecture-styles/code-contoh-microservices/apps.mjs';
import { createApp as createAuditedApp } from '../sesi-01/05-design-patterns/code-contoh-singleton/after.mjs';
import { ReceiptBuilder } from '../sesi-01/05-design-patterns/code-contoh-builder/after.mjs';
import { makeExternalAdapter } from '../sesi-01/05-design-patterns/code-contoh-adapter/after.mjs';
import { mask } from '../sesi-01/05-design-patterns/code-contoh-strategy/after.mjs';
import { makeTransferSubject } from '../sesi-01/05-design-patterns/code-contoh-observer/after.mjs';

const demos = await findDemos();
const item = { id: 'T-1', amount: 50_000 };
const quote = { amount: 50_000, fee: 2_500, total: 52_500 };
const srpTransfer = { recipient: 'Nadia', amount: 50_000 };
const expected = {
  express: [
    { status: 200, body: quote },
    { status: 400, body: { error: 'INVALID_REQUEST' } },
    { status: 422, body: { error: 'INVALID_AMOUNT' } },
    { status: 422, body: { error: 'INSUFFICIENT_FUNDS' } },
  ],
  srp: { transfer: srpTransfer, saved: [srpTransfer], messages: ['Transfer untuk Nadia'] },
  ocp: [50_000, 52_500],
  lsp: { saved: item, read: item },
  isp: { amount: 50_000 },
  dip: item,
  layered: { status: 200, body: { account_id: 'A-100', approved_nominal: 50_000 } },
  mvc: 'Transfer T-1 | 50000 IDR | APPROVED',
  mvvm: [2, 1],
  clean: { status: 201, body: { nominal: 50_000, biaya: 2_500 } },
  hexagonal: item,
  'ddd-tactical': { transferIds: ['T-1', 'T-2'], total: 70_000, needsReview: true },
  'bounded-context': { recipient: 'Nadia', message: 'Transfer T-1 tercatat' },
  monolith: quote,
  microservices: quote,
  factory: { channel: 'email', from: 'transfer@example.test', message: 'Transfer untuk Nadia' },
  builder: { transferId: 'T-1', recipient: 'Nadia', locale: 'id-ID', note: 'Simulasi' },
  singleton: ['quote.created', 'quote.viewed'],
  adapter: [item, null],
  facade: 'Nadia: 52500 IDR',
  strategy: ['••••5678', '••••'],
  observer: ['view: APPROVED', 'audit: T-1'],
  repository: [item],
};

test('semua lab CLI punya skenario pembanding', () => {
  assert.deepEqual([...demos.keys()].sort(), [...Object.keys(expected), 'event-driven', 'transaction'].sort());
});

for (const [id, outcome] of Object.entries(expected)) {
  test(`${id}: before dan after memenuhi hasil skenario`, async () => {
    assert.deepEqual(await runDemo(demos, id, 'before'), outcome);
    assert.deepEqual(await runDemo(demos, id, 'after'), outcome);
  });
}

test('transaction: status HTTP sama, rollback menjaga kedua penyimpanan konsisten', async () => {
  const before = await runDemo(demos, 'transaction', 'before');
  const after = await runDemo(demos, 'transaction', 'after');
  assert.deepEqual(after.success, before.success);
  assert.deepEqual(after.failure, before.failure);
  assert.deepEqual(before.store, { transfers: ['T-1', 'T-2'], ledger: ['T-1'] });
  assert.deepEqual(after.store, { transfers: ['T-1'], ledger: ['T-1'] });
});

test('event-driven: retry, duplicate delivery, dan dead-letter', async () => {
  const before = await runDemo(demos, 'event-driven', 'before');
  const after = await runDemo(demos, 'event-driven', 'after');
  assert.deepEqual(before, { statusOnReturn: 'NOTIFIED', notifications: ['Transfer T-1 tercatat'] });
  assert.deepEqual(after, {
    statusOnReturn: 'QUEUED',
    notifications: before.notifications,
    sendAttempts: { 'T-1': 2, 'T-2': 3 },
    deadLetters: [{ id: 'evt-2', attempts: 3, reason: 'Destination unavailable' }],
  });
});

test('use case Express memakai fake public contract tanpa HTTP atau repository', () => {
  const quoteTransfer = makeQuoteTransfer({ hasFunds: (id, total) => id === 'A-100' && total === 52_500 });
  assert.deepEqual(quoteTransfer({ accountId: 'A-100', amount: 50_000 }), quote);
});

test('OCP: kebijakan tambahan dapat dipasang tanpa menyunting kalkulator', () => {
  assert.equal(calculateTotal(50_000, (amount) => amount * 0.1), 55_000);
});

test('LSP: read-only tidak memenuhi kontrak simpan dan after mengekspos read saja', () => {
  assert.throws(() => saveUsing(makeReadOnlyStore(item), item), /cannot save/);
  const reader = makeReader(item);
  assert.deepEqual(reader.find(item.id), item);
  assert.equal(reader.save, undefined);
});

test('DIP: factory menerima port palsu tanpa menyentuh ledger', () => {
  assert.deepEqual(makeGetTransfer({ find: () => item })('fake'), item);
});

test('Clean: use case menerima gateway palsu dan menolak nominal sebelum menyimpan', () => {
  const saved = [];
  const create = makeCreateQuote({ save: (value) => saved.push(value) });
  assert.throws(() => create(0), /Invalid amount/);
  assert.deepEqual(saved, []);
  assert.deepEqual(create(50_000), { amount: 50_000, fee: 2_500 });
  assert.equal(saved.length, 1);
});

test('Hexagonal: port masuk yang sama dapat dipakai event adapter', () => {
  const storage = makeMemoryAdapter();
  const registerEvent = eventAdapter(makeRegisterTransfer(storage));
  assert.deepEqual(registerEvent({ transferId: 'T-1', nominalRupiah: 50_000 }), item);
  assert.deepEqual(storage.find('T-1'), item);
});

test('DDD: aggregate menolak duplikasi dan limit tanpa mengubah state', () => {
  const batch = new TransferBatch(50_000);
  batch.add(item);
  assert.throws(() => batch.add(item), /Duplicate transfer/);
  assert.throws(() => batch.add({ id: 'T-2', amount: 1 }), /Invalid batch total/);
  assert.deepEqual(batch.snapshot(), { transferIds: ['T-1'], total: 50_000 });
});

test('DDD: rupiah dibandingkan berdasarkan nilai dan operasi tambah menghasilkan object baru', () => {
  const amount = new Rupiah(50_000);
  assert(amount.equals(new Rupiah(50_000)));
  assert(amount.plus(new Rupiah(2_500)).equals(new Rupiah(52_500)));
  assert.equal(amount.amount, 50_000);
});

test('microservices: quotes mengubah kegagalan Accounts menjadi status 503', async () => {
  const failingAccounts = express();
  failingAccounts.get('/accounts/:id/balance', (request, response) => response.sendStatus(500));
  await withServer(failingAccounts, (accountsUrl) => {
    return withServer(createQuotesApp(accountsUrl), async (quotesUrl) => {
      const result = await postJson(`${quotesUrl}/transfers/quote`, { accountId: 'A-100', amount: 50_000 });
      assert.deepEqual(result, { status: 503, body: { error: 'ACCOUNTS_UNAVAILABLE' } });
    });
  });
});

test('Singleton: dua fitur berbagi instance, dua aplikasi memiliki state terisolasi', () => {
  const first = createAuditedApp();
  first.createQuote();
  first.viewQuote();
  assert.deepEqual(first.readAudit(), ['quote.created', 'quote.viewed']);
  assert.deepEqual(createAuditedApp().readAudit(), []);
});

test('Builder: field wajib divalidasi dan perubahan builder tidak mengubah hasil sebelumnya', () => {
  const builder = new ReceiptBuilder();
  assert.throws(() => builder.build(), /needs a transfer/);
  const original = builder.forTransfer('T-1', 'Nadia').build();
  assert.equal(original.note, '');
  assert.equal(builder.withNote('Catatan').build().note, 'Catatan');
  assert.equal(original.note, '');
  assert(Object.isFrozen(original));
});

test('Adapter: error selain not-found tetap dipropagasikan', () => {
  const adapter = makeExternalAdapter({ fetchRecord: () => ({ nominal_idr: 'broken' }) });
  assert.throws(() => adapter.find('T-1'), /Invalid vendor amount/);
});

test('Strategy: mode tak dikenal ditolak di boundary', () => {
  assert.throws(() => mask('12345678', 'missing'), /Unknown masking mode/);
});

test('Observer: unsubscribe menghentikan notifikasi untuk observer tersebut', () => {
  const subject = makeTransferSubject();
  const events = [];
  const unsubscribe = subject.subscribe((event) => events.push(event.id));
  subject.approve('T-1');
  unsubscribe();
  subject.approve('T-2');
  assert.deepEqual(events, ['T-1']);
});

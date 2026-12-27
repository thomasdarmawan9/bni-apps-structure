import { makeRegisterTransfer } from './core.mjs';

export function httpAdapter(registerTransfer) {
  return (body) => registerTransfer({ id: body.id, amount: body.amount });
}

export function eventAdapter(registerTransfer) {
  return ({ transferId, nominalRupiah }) => registerTransfer({ id: transferId, amount: nominalRupiah });
}

export function makeMemoryAdapter() {
  const records = new Map();
  return {
    save: (transfer) => records.set(transfer.id, transfer),
    find: (id) => records.get(id),
  };
}

export function run() {
  const storage = makeMemoryAdapter();
  const register = makeRegisterTransfer(storage);
  const submitHttp = httpAdapter(register);
  // Input adapter kedua memakai port register yang sama.
  return submitHttp({ id: 'T-1', amount: 50_000 });
}

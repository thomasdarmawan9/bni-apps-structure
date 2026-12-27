/** @typedef {{ read(id: string): object, save(item: object): void, delete(id: string): void }} TransferAccess */

/** @param {TransferAccess} access */
export function makeSummary(access) {
  return (id) => ({ amount: access.read(id).amount });
}

export function run() {
  const rows = new Map([['T-1', { id: 'T-1', amount: 50_000 }]]);
  const access = {
    read: (id) => rows.get(id),
    save: (transfer) => rows.set(transfer.id, transfer),
    delete: (id) => rows.delete(id),
  };
  return makeSummary(access)('T-1');
}

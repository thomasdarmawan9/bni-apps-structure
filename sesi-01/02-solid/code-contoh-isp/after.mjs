/** @typedef {{ read(id: string): { amount: number } }} TransferReader */

/** @param {TransferReader} reader */
export function makeSummary(reader) {
  return (id) => ({ amount: reader.read(id).amount });
}

export function run() {
  const fixture = { 'T-1': { amount: 50_000 } };
  return makeSummary({ read: (id) => fixture[id] })('T-1');
}

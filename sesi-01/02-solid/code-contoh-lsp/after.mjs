export function makeReader(item) {
  return { find: (id) => id === item.id ? item : undefined };
}

function makeWriter() {
  const transfers = new Map();
  return {
    save(transfer) { transfers.set(transfer.id, transfer); },
    findSaved(id) { return transfers.get(id); },
  };
}

/** @param {{save(transfer: {id: string, amount: number}): void}} writer */
export function saveUsing(writer, transfer) {
  writer.save(transfer);
}

export function run() {
  const item = { id: 'T-1', amount: 50_000 };
  const writer = makeWriter();
  saveUsing(writer, item);
  return { saved: writer.findSaved(item.id), read: makeReader(item).find(item.id) };
}

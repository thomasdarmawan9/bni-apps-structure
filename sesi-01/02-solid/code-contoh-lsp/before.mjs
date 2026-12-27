export function makeReadOnlyStore(item) {
  return {
    find: (id) => id === item.id ? item : undefined,
    save() { throw new Error('Read-only store cannot save'); },
  };
}

export function saveUsing(store, item) {
  store.save(item);
}

export function run() {
  const item = { id: 'T-1', amount: 50_000 };
  const saved = [];
  saveUsing({ save: (transfer) => saved.push(transfer) }, item);
  return { saved: saved[0], read: makeReadOnlyStore(item).find(item.id) };
}

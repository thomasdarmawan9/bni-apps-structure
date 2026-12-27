export function exercise(makeController) {
  const store = { transfers: [], ledger: [] };
  const submit = makeController(store);
  return {
    success: submit({ id: 'T-1', forceFailure: false }),
    failure: submit({ id: 'T-2', forceFailure: true }),
    store,
  };
}

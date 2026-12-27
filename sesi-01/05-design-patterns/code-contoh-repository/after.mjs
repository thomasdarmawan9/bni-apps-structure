export function makeTransferRepository(rows) {
  return {
    listPending() {
      return rows.filter((row) => row.state_code === 'P')
        .map((row) => ({ id: row.transfer_no, amount: row.rupiah }));
    },
  };
}

export function makePendingTransferReport(repository) {
  return () => repository.listPending();
}

export function run() {
  const repository = makeTransferRepository([{ transfer_no: 'T-1', rupiah: 50_000, state_code: 'P' }]);
  return makePendingTransferReport(repository)();
}

function makeTransferModel(transfers) {
  return { find: (id) => transfers.find((transfer) => transfer.id === id) };
}

function renderReceipt(transfer) {
  return transfer
    ? `Transfer ${transfer.id} | ${transfer.amount} IDR | ${transfer.status}`
    : 'Transfer tidak ditemukan';
}

function makeReceiptController(model, view) {
  return ({ id }) => view(model.find(id));
}

export function run() {
  const model = makeTransferModel([{ id: 'T-1', amount: 50_000, status: 'APPROVED' }]);
  const show = makeReceiptController(model, renderReceipt);
  return show({ id: 'T-1' });
}

/** Port keluar: repository.save(transfer). Port masuk: registerTransfer(input). */
export function makeRegisterTransfer(repository) {
  return function registerTransfer({ id, amount }) {
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('Invalid amount');
    const transfer = { id, amount };
    repository.save(transfer);
    return transfer;
  };
}

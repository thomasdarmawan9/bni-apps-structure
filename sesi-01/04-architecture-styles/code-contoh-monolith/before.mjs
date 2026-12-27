export function run() {
  const store = { accounts: { 'A-100': { available: 250_000 } } };
  const request = { accountId: 'A-100', amount: 50_000 };
  // Kode penawaran mengetahui skema penyimpanan milik akun.
  const fee = 2_500;
  const balance = store.accounts[request.accountId]?.available ?? 0;
  const total = request.amount + fee;
  if (request.amount <= 0 || total > balance) return { error: 'TRANSFER_REJECTED' };
  return { amount: request.amount, fee, total };
}

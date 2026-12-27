export function run() {
  const input = { id: 'T-1' };
  const row = { id: 'T-1', amount: 50_000, status: 'APPROVED' };
  return input.id === row.id
    ? `Transfer ${row.id} | ${row.amount} IDR | ${row.status}`
    : 'Transfer tidak ditemukan';
}

export function run() {
  const rows = [{ transfer_no: 'T-1', rupiah: 50_000, state_code: 'P' }];
  // Use case menyaring kolom dan status yang spesifik ke penyimpanan.
  return rows.filter((row) => row.state_code === 'P')
    .map((row) => ({ id: row.transfer_no, amount: row.rupiah }));
}

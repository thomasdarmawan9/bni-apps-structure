const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export const rupiah = (amount) => currency.format(amount);

export async function loadTransfers(signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}transfers.json`, { signal });
  if (!response.ok) throw new Error('Riwayat gagal dimuat.');
  return response.json();
}

export function filterTransfers(transfers, search) {
  const query = search.trim().toLowerCase();
  return transfers.filter((transfer) => transfer.recipient.toLowerCase().includes(query));
}

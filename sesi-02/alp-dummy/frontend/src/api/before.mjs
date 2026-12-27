// Baseline: kedua aksi mengulang pembuatan URL, parsing JSON, dan penanganan status.
const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export async function getItems({ signal } = {}) {
  const response = await fetch(`${baseUrl}/api/items`, { signal });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Gagal mengambil daftar.');
  return data;
}

export async function createItem(name) {
  const response = await fetch(`${baseUrl}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Gagal menambah item.');
  return data;
}

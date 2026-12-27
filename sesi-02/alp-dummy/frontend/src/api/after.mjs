const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(0, 'NETWORK_ERROR', 'Gagal terhubung ke API. Periksa backend dan proxy.');
  }

  const contentType = response.headers.get('Content-Type') ?? '';
  const data = contentType.includes('application/json') ? await response.json().catch(() => null) : null;
  if (!response.ok) {
    throw new ApiError(response.status, data?.code ?? 'HTTP_ERROR',
      data?.message ?? `API mengembalikan HTTP ${response.status}. Periksa backend dan proxy.`);
  }
  if (data === null) throw new ApiError(response.status, 'INVALID_RESPONSE', 'API gagal mengirim JSON yang valid.');
  return data;
}

export async function getItems({ signal } = {}) {
  const rows = await request('/api/items', { signal });
  if (!Array.isArray(rows)) throw new ApiError(200, 'INVALID_RESPONSE', 'API gagal mengirim daftar item.');
  return rows;
}

export function createItem(name) {
  return request('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}

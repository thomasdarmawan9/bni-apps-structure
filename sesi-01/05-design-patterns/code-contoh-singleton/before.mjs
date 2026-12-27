// Satu array hidup sepanjang modul dan dibaca oleh semua konsumen yang mengimpornya.
const processAudit = [];

export function run() {
  processAudit.push('quote.created', 'quote.viewed');
  return [...processAudit];
}

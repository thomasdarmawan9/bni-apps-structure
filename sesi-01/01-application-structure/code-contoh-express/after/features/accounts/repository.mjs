// Modul accounts dapat mengubah skema ini tanpa mengubah fitur transfers.
export function makeAccountRepository() {
  const balancesById = new Map([['A-100', 250_000]]);
  return { findAvailableBalance: (id) => balancesById.get(id) };
}

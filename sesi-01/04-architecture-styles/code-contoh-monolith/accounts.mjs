export function makeAccountModule() {
  const balances = new Map([['A-100', 250_000]]);
  return { findBalance: (accountId) => balances.get(accountId) ?? null };
}

import { accounts, quote, receipt } from './subsystems.mjs';

export function run() {
  const name = accounts.nameOf('A-100');
  if (!name) throw new Error('Account not found');
  const cost = quote.calculate(50_000);
  return receipt.format(name, cost);
}

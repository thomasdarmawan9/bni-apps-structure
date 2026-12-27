import { priceTransfer } from './policy.mjs';

// Kontrak dependency use case hanya membutuhkan hasFunds(accountId, total).
export function makeQuoteTransfer({ hasFunds }) {
  return ({ accountId, amount }) => {
    const quote = priceTransfer(amount);
    if (quote.error) return quote;
    if (!hasFunds(accountId, quote.total)) return { error: 'INSUFFICIENT_FUNDS' };
    return quote;
  };
}

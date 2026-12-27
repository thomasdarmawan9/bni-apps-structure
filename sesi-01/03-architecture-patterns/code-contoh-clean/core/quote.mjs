export function makeQuote(amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('Invalid amount');
  return { amount, fee: 2_500 };
}

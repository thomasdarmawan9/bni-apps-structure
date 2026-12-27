export function priceTransfer(amount) {
  if (amount <= 0) return { error: 'INVALID_AMOUNT' };
  const fee = 2_500;
  return { amount, fee, total: amount + fee };
}

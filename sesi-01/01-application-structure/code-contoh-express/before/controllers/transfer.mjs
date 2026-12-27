import { canQuote } from '../services/transfer.mjs';

export function quote(request, response) {
  const { accountId, amount } = request.body ?? {};
  if (typeof accountId !== 'string' || !accountId.trim() || !Number.isSafeInteger(amount)) {
    return response.status(400).json({ error: 'INVALID_REQUEST' });
  }
  if (amount <= 0) return response.status(422).json({ error: 'INVALID_AMOUNT' });

  const fee = 2_500;
  const total = amount + fee;
  if (!canQuote(accountId, total)) return response.status(422).json({ error: 'INSUFFICIENT_FUNDS' });
  return response.json({ amount, fee, total });
}

import { accountRows } from '../repositories/account-rows.mjs';

export function canQuote(accountId, total) {
  const row = accountRows.find((row) => row.account_no === accountId);
  return row && row.available_balance >= total;
}

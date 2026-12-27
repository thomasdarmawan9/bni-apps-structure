import { makeAccountRepository } from './repository.mjs';

export function makeAccounts(repository = makeAccountRepository()) {
  return {
    // Public contract: ID dan jumlah dalam rupiah bulat, hasil boolean.
    hasFunds: (accountId, total) => (repository.findAvailableBalance(accountId) ?? 0) >= total,
  };
}

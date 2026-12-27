import { accounts, quote, receipt } from './subsystems.mjs';

function makePreviewFacade({ accounts, quote, receipt }) {
  return {
    preview(accountId, amount) {
      const name = accounts.nameOf(accountId);
      if (!name) throw new Error('Account not found');
      return receipt.format(name, quote.calculate(amount));
    },
  };
}

export const run = () => makePreviewFacade({ accounts, quote, receipt }).preview('A-100', 50_000);

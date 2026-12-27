export function makeQuoteModule(accounts) {
  return {
    async quote({ accountId, amount }) {
      const fee = 2_500;
      const total = amount + fee;
      if (!Number.isSafeInteger(amount) || amount <= 0) return { error: 'TRANSFER_REJECTED' };
      const balance = await accounts.findBalance(accountId);
      if (balance === null || total > balance) return { error: 'TRANSFER_REJECTED' };
      return { amount, fee, total };
    },
  };
}

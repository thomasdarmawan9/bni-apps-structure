import express from 'express';
import { makeAccountModule } from '../code-contoh-monolith/accounts.mjs';
import { makeQuoteModule } from '../code-contoh-monolith/quotes.mjs';

export function createAccountsApp() {
  const app = express();
  const accounts = makeAccountModule();

  app.get('/accounts/:id/balance', (request, response) => {
    const balance = accounts.findBalance(request.params.id);
    if (balance === null) return response.status(404).json({ error: 'ACCOUNT_NOT_FOUND' });
    return response.json({ balance });
  });

  return app;
}

export function makeAccountsClient(origin) {
  return {
    async findBalance(id) {
      const response = await fetch(new URL(`/accounts/${encodeURIComponent(id)}/balance`, origin), {
        signal: AbortSignal.timeout(2_000),
      });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('Accounts request failed');
      const { balance } = await response.json();
      if (!Number.isSafeInteger(balance) || balance < 0) throw new Error('Invalid balance response');
      return balance;
    },
  };
}

export function createQuotesApp(origin) {
  const app = express();
  const quotes = makeQuoteModule(makeAccountsClient(origin));
  app.use(express.json());

  app.post('/transfers/quote', async (request, response) => {
    const { accountId, amount } = request.body ?? {};
    if (typeof accountId !== 'string' || !accountId.trim() || !Number.isSafeInteger(amount)) {
      return response.status(400).json({ error: 'INVALID_REQUEST' });
    }
    try {
      const result = await quotes.quote({ accountId, amount });
      return response.status(result.error ? 422 : 200).json(result);
    } catch {
      return response.status(503).json({ error: 'ACCOUNTS_UNAVAILABLE' });
    }
  });

  return app;
}

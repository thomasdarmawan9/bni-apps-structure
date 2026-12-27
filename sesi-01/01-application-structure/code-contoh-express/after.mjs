import express from 'express';
import { makeAccounts } from './after/features/accounts/index.mjs';
import { makeTransferRoutes } from './after/features/transfers/index.mjs';
import { exerciseQuote } from './scenario.mjs';

export function createApp(accounts = makeAccounts()) {
  const app = express();
  app.use(express.json({ strict: false }));
  app.use('/transfers', makeTransferRoutes(accounts));
  return app;
}

export const run = () => exerciseQuote(createApp());

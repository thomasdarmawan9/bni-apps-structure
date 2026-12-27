import express from 'express';
import { quote } from './before/controllers/transfer.mjs';
import { exerciseQuote } from './scenario.mjs';

export function createApp() {
  const app = express();
  app.use(express.json({ strict: false }));
  app.post('/transfers/quote', quote);
  return app;
}

export const run = () => exerciseQuote(createApp());

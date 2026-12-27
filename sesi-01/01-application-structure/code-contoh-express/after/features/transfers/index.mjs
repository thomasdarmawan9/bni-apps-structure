import { transferRoutes } from './routes.mjs';
import { makeQuoteTransfer } from './service.mjs';

export function makeTransferRoutes(accounts) {
  return transferRoutes(makeQuoteTransfer(accounts));
}

import { makeAccountModule } from './accounts.mjs';
import { makeQuoteModule } from './quotes.mjs';

export function makeModularApp() {
  return makeQuoteModule(makeAccountModule());
}

export const run = () => makeModularApp().quote({ accountId: 'A-100', amount: 50_000 });

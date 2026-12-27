import { postJson, withServer } from '../../../shared/http.mjs';

export function exerciseQuote(app) {
  return withServer(app, (url) => Promise.all([
    { accountId: 'A-100', amount: 50_000 },
    { accountId: 'A-100', amount: '50000' },
    { accountId: 'A-100', amount: 0 },
    { accountId: 'A-100', amount: 250_000 },
  ].map((input) => postJson(`${url}/transfers/quote`, input))));
}

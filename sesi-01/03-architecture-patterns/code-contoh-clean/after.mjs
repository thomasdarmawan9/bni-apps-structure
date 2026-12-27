import { makeCreateQuote } from './core/create-quote.mjs';

function makeQuoteHttpAdapter(createQuote) {
  return ({ body }) => {
    const { amount, fee } = createQuote(body.nominal);
    return { status: 201, body: { nominal: amount, biaya: fee } };
  };
}

export function run() {
  const databaseRows = [];
  const gateway = { save: ({ amount, fee }) => databaseRows.push({ nominal_idr: amount, fee_idr: fee }) };
  const quoteHttp = makeQuoteHttpAdapter(makeCreateQuote(gateway));
  return quoteHttp({ body: { nominal: 50_000 } });
}

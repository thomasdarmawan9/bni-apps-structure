import { makeQuote } from './quote.mjs';

export function makeCreateQuote(gateway) {
  return (amount) => {
    const quote = makeQuote(amount);
    gateway.save(quote);
    return quote;
  };
}

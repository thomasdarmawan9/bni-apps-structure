export const accounts = { nameOf: (id) => id === 'A-100' ? 'Nadia' : null };
export const quote = { calculate: (amount) => ({ amount, fee: 2_500 }) };
export const receipt = { format: (name, quote) => `${name}: ${quote.amount + quote.fee} IDR` };

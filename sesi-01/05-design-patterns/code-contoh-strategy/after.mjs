const strategies = new Map([
  ['partial', (value) => `••••${value.slice(-4)}`],
  ['full', () => '••••'],
]);

function displayAccount(accountNumber, strategy) {
  return strategy(accountNumber);
}

export function mask(accountNumber, mode) {
  const strategy = strategies.get(mode);
  if (!strategy) throw new Error('Unknown masking mode');
  return displayAccount(accountNumber, strategy);
}

export const run = () => ['partial', 'full'].map((mode) => mask('12345678', mode));

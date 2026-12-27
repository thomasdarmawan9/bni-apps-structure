function mask(value, mode) {
  if (mode === 'partial') return `••••${value.slice(-4)}`;
  if (mode === 'full') return '••••';
  throw new Error('Unknown masking mode');
}

export const run = () => ['partial', 'full'].map((mode) => mask('12345678', mode));

export function totalFor(channel, amount) {
  if (channel === 'internal') return amount;
  if (channel === 'external') return amount + 2_500;
  throw new Error('Unknown transfer channel');
}

export function run() {
  return ['internal', 'external'].map((channel) => totalFor(channel, 50_000));
}

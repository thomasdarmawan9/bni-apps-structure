export function calculateTotal(amount, feePolicy) {
  return amount + feePolicy(amount);
}

const policies = new Map([
  ['internal', () => 0],
  ['external', () => 2_500],
]);

export function run() {
  return ['internal', 'external'].map((channel) => calculateTotal(50_000, policies.get(channel)));
}

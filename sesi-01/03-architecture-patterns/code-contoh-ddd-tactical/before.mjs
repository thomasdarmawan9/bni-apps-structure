export function run() {
  const limit = 100_000;
  const lines = [];
  let total = 0;
  for (const line of [{ id: 'T-1', amount: 50_000 }, { id: 'T-2', amount: 20_000 }]) {
    if (!Number.isSafeInteger(line.amount) || line.amount <= 0 || total + line.amount > limit) {
      throw new Error('Invalid batch total');
    }
    if (lines.some(({ id }) => id === line.id)) throw new Error('Duplicate transfer');
    lines.push(line);
    total += line.amount;
  }
  return { transferIds: lines.map(({ id }) => id), total, needsReview: total >= 60_000 };
}

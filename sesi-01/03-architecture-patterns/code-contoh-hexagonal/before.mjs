export function run() {
  const records = new Map();
  const http = (body) => {
    if (!Number.isSafeInteger(body.amount) || body.amount <= 0) throw new Error('Invalid amount');
    records.set(body.id, body.amount);
    return { id: body.id, amount: body.amount };
  };
  return http({ id: 'T-1', amount: 50_000 });
}

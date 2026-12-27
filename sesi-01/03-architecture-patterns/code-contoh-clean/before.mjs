function quote(request, store) {
  const amount = request.body.nominal;
  if (amount <= 0) throw new Error('Invalid amount');
  const result = { nominal: amount, biaya: 2_500 };
  store.push(result);
  return { status: 201, body: result };
}

export const run = () => quote({ body: { nominal: 50_000 } }, []);

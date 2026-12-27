const databaseRows = [{ account_no: 'A-100', balance_idr: 250_000 }];

export function submit(request) {
  const row = databaseRows.find((row) => row.account_no === request.account_id);
  if (!Number.isInteger(request.nominal)) return { status: 400, body: { error: 'INVALID_REQUEST' } };
  if (!row || request.nominal <= 0 || request.nominal > row.balance_idr) {
    return { status: 422, body: { error: 'TRANSFER_REJECTED' } };
  }
  return { status: 200, body: { account_id: row.account_no, approved_nominal: request.nominal } };
}

export const run = () => submit({ account_id: 'A-100', nominal: 50_000 });

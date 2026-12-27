function mayTransfer({ amount, available }) {
  return amount > 0 && amount <= available;
}

// Application layer memiliki dependency pada operasi readBalance.
function makeCheckTransfer(readBalance) {
  return ({ id, amount }) => mayTransfer({ amount, available: readBalance(id) ?? 0 });
}

function makeController(checkTransfer) {
  return (requestDto) => {
    if (!Number.isInteger(requestDto.nominal)) return { status: 400, body: { error: 'INVALID_REQUEST' } };
    const input = { id: requestDto.account_id, amount: requestDto.nominal };
    if (!checkTransfer(input)) return { status: 422, body: { error: 'TRANSFER_REJECTED' } };
    return { status: 200, body: { account_id: input.id, approved_nominal: input.amount } };
  };
}

export function run() {
  const balances = new Map([['A-100', 250_000]]);
  const submit = makeController(makeCheckTransfer((id) => balances.get(id)));
  return submit({ account_id: 'A-100', nominal: 50_000 });
}

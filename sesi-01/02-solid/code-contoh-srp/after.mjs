function prepare(input) {
  const recipient = input.recipient.trim();
  if (!recipient || input.amount <= 0) throw new Error('Invalid transfer');
  return { recipient, amount: input.amount };
}

export function makeSubmitTransfer({ repository, notifier }) {
  return async (input) => {
    const transfer = prepare(input);
    await repository.save(transfer);
    await notifier.send(transfer);
    return transfer;
  };
}

export async function run() {
  const saved = [];
  const messages = [];
  const submit = makeSubmitTransfer({
    repository: { save: (transfer) => saved.push(transfer) },
    notifier: { send: ({ recipient }) => messages.push(`Transfer untuk ${recipient}`) },
  });
  const transfer = await submit({ recipient: ' Nadia ', amount: 50_000 });
  return { transfer, saved, messages };
}

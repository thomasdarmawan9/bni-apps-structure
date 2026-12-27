export async function run() {
  const saved = [];
  const messages = [];

  function handle(input) {
    if (!input.recipient.trim() || input.amount <= 0) throw new Error('Invalid transfer');
    const transfer = { recipient: input.recipient.trim(), amount: input.amount };
    saved.push(transfer);
    messages.push(`Transfer untuk ${transfer.recipient}`);
    return transfer;
  }

  const transfer = handle({ recipient: ' Nadia ', amount: 50_000 });
  return { transfer, saved, messages };
}

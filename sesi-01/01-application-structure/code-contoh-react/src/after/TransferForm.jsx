import React from 'react';

export function TransferForm({ onAdd }) {
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const recipient = String(data.get('recipient')).trim();
    const amount = Number(data.get('amount'));
    if (!recipient || !Number.isSafeInteger(amount) || amount < 1) return;
    onAdd(recipient, amount);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit}>
      <label>Penerima <input name="recipient" required maxLength={80} /></label>
      <label>Nominal <input name="amount" type="number" min="1" max="1000000000" required /></label>
      <button type="submit">Tambah</button>
    </form>
  );
}

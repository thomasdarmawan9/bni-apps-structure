import React from 'react';
import { rupiah } from '../data.js';

export function TransferList({ rows, total, search, onSearch }) {
  return (
    <>
      <label>Filter penerima <input value={search} onChange={(event) => onSearch(event.target.value)} /></label>
      <p role="status">Total hasil {rupiah(total)}</p>
      <ul>{rows.map(({ id, recipient, amount }) => <li key={id}>{recipient} · {rupiah(amount)}</li>)}</ul>
      {rows.length === 0 && <p>Tidak ada hasil.</p>}
    </>
  );
}

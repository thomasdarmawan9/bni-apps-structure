import React, { useEffect, useState } from 'react';
import { filterTransfers, loadTransfers, rupiah } from './data.js';

export function Before() {
  const [transfers, setTransfers] = useState(null);
  const [filtered, setFiltered] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    loadTransfers(controller.signal).then((rows) => {
      setTransfers(rows);
      setFiltered(rows);
      setTotal(rows.reduce((sum, row) => sum + row.amount, 0));
    }).catch(() => {
      if (!controller.signal.aborted) setError('Riwayat gagal dimuat.');
    });
    return () => controller.abort();
  }, []);

  // Filter dan penambahan data harus sama-sama menyinkronkan state turunan.
  function onSearch(event) {
    const value = event.target.value;
    setSearch(value);
    const rows = filterTransfers(transfers, value);
    setFiltered(rows);
    setTotal(rows.reduce((sum, row) => sum + row.amount, 0));
  }

  function onAdd(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const recipient = String(data.get('recipient')).trim();
    const amount = Number(data.get('amount'));
    if (!recipient || !Number.isSafeInteger(amount) || amount < 1) return;

    const next = [...transfers, { id: crypto.randomUUID(), recipient, amount }];
    const rows = filterTransfers(next, search);
    setTransfers(next);
    setFiltered(rows);
    setTotal(rows.reduce((sum, row) => sum + row.amount, 0));
    event.currentTarget.reset();
  }

  if (error) return <p role="alert">{error}</p>;
  if (!transfers) return <p role="status">Memuat riwayat…</p>;

  return (
    <>
      <section>
        <h2>Tambah transfer simulasi</h2>
        <form onSubmit={onAdd}>
          <label>Penerima <input name="recipient" required maxLength={80} /></label>
          <label>Nominal <input name="amount" type="number" min="1" max="1000000000" required /></label>
          <button type="submit">Tambah</button>
        </form>
      </section>
      <section>
        <h2>Daftar transfer</h2>
        <label>Filter penerima <input value={search} onChange={onSearch} /></label>
        <p role="status">Total hasil {rupiah(total)}</p>
        <ul>{filtered.map(({ id, recipient, amount }) => <li key={id}>{recipient} · {rupiah(amount)}</li>)}</ul>
        {filtered.length === 0 && <p>Tidak ada hasil.</p>}
      </section>
    </>
  );
}

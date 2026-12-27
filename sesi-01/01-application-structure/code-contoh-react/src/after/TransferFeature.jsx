import React, { useState } from 'react';
import { filterTransfers } from '../data.js';
import { Panel } from './Panel.jsx';
import { TransferForm } from './TransferForm.jsx';
import { TransferList } from './TransferList.jsx';
import { useTransfers } from './useTransfers.js';

export function After() {
  const { transfers, error, addTransfer } = useTransfers();
  const [search, setSearch] = useState('');

  if (error) return <p role="alert">{error}</p>;
  if (!transfers) return <p role="status">Memuat riwayat…</p>;

  const rows = filterTransfers(transfers, search);
  const total = rows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <>
      <Panel title="Tambah transfer simulasi"><TransferForm onAdd={addTransfer} /></Panel>
      <Panel title="Daftar transfer">
        <TransferList rows={rows} total={total} search={search} onSearch={setSearch} />
      </Panel>
    </>
  );
}

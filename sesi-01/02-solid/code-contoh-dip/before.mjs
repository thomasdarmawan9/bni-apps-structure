import { lookupLedgerRow } from './ledger-adapter.mjs';

function getTransfer(id) {
  const row = lookupLedgerRow(id);
  return row ? { id: row.transfer_id, amount: row.nominal_idr } : null;
}

export const run = () => getTransfer('T-1');
